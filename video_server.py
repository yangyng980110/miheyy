#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
简单的视频流服务器，支持Range请求
"""

import os
import re
import socket
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import unquote
import mimetypes

class VideoStreamHandler(BaseHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

    def end_headers(self):
        # 添加CORS头
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Range, Content-Type')
        super().end_headers()

    def do_HEAD(self):
        # HEAD请求与GET请求相同，但不返回响应体
        self.do_GET_HEAD(send_body=False)
    
    def do_GET(self):
        # GET请求返回完整响应
        self.do_GET_HEAD(send_body=True)
    
    def do_GET_HEAD(self, send_body=True):
        # 解码URL路径
        path = unquote(self.path)
        original_path = path
        
        # 移除查询参数
        if '?' in path:
            path = path.split('?')[0]
        
        # 处理根路径
        if path == '/':
            path = '/index.html'
        
        # 移除开头的斜杠
        if path.startswith('/'):
            path = path[1:]
        
        # 构建完整文件路径
        file_path = os.path.join(os.getcwd(), path)
        
        print(f"[请求] {self.address_string()} -> 原始路径: {original_path}")
        print(f"[调试] 处理后路径: {path}")
        print(f"[调试] 完整文件路径: {file_path}")
        print(f"[调试] 当前工作目录: {os.getcwd()}")
        print(f"[调试] 文件是否存在: {os.path.exists(file_path)}")
        
        # 检查文件是否存在
        if not os.path.exists(file_path):
            print(f"[404] 文件不存在: {file_path}")
            # 列出当前目录内容用于调试
            try:
                current_dir = os.path.dirname(file_path) if os.path.dirname(file_path) else os.getcwd()
                print(f"[调试] 目录 {current_dir} 的内容:")
                for item in os.listdir(current_dir):
                    item_path = os.path.join(current_dir, item)
                    print(f"  - {item} ({'目录' if os.path.isdir(item_path) else '文件'})")
            except Exception as e:
                print(f"[调试] 无法列出目录内容: {e}")
            self.send_error(404, "File not found")
            return
            
        # 检查是否为文件（而不是目录）
        if not os.path.isfile(file_path):
            print(f"[404] 路径不是文件: {file_path}")
            self.send_error(404, "Not a file")
            return
        
        # 获取文件大小
        file_size = os.path.getsize(file_path)
        
        # 获取MIME类型
        content_type, _ = mimetypes.guess_type(file_path)
        if content_type is None:
            content_type = 'application/octet-stream'
        
        # 获取Range请求头
        range_header = self.headers.get('Range')
        if range_header:
            print(f"[Range请求] {range_header}")
            # 解析Range头
            try:
                # Range: bytes=start-end
                range_match = range_header.replace('bytes=', '').split('-')
                start = int(range_match[0]) if range_match[0] else 0
                end = int(range_match[1]) if range_match[1] else file_size - 1
                
                # 确保范围有效
                start = max(0, min(start, file_size - 1))
                end = max(start, min(end, file_size - 1))
                content_length = end - start + 1
                
                print(f"[Range] {start}-{end}/{file_size} ({content_length} bytes)")
                
                # 发送206 Partial Content响应
                self.send_response(206)
                self.send_header('Content-Type', content_type)
                self.send_header('Content-Length', str(content_length))
                self.send_header('Content-Range', f'bytes {start}-{end}/{file_size}')
                self.send_header('Accept-Ranges', 'bytes')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
                self.send_header('Access-Control-Allow-Headers', 'Range, Content-Type')
                self.send_header('Cache-Control', 'no-cache')
                self.end_headers()
                
                if send_body:
                    try:
                        with open(file_path, 'rb') as f:
                            f.seek(start)
                            remaining = content_length
                            chunk_size = 65536  # 增大块大小提高效率
                            bytes_sent = 0
                            while remaining > 0:
                                read_size = min(chunk_size, remaining)
                                chunk = f.read(read_size)
                                if not chunk:
                                    break
                                try:
                                    self.wfile.write(chunk)
                                    bytes_sent += len(chunk)
                                    remaining -= len(chunk)
                                    
                                    # 每发送1MB数据检查一次连接状态
                                    if bytes_sent % (1024 * 1024) == 0:
                                        self.wfile.flush()
                                        
                                except (ConnectionResetError, BrokenPipeError, OSError) as conn_err:
                                    # 客户端断开连接是正常现象，不记录为错误
                                    print(f"[信息] 客户端断开连接 (已发送 {bytes_sent}/{content_length} 字节)")
                                    return
                                except Exception as e:
                                    print(f"[错误] 发送数据时出错: {e}")
                                    return
                        print(f"[成功] Range请求完成: {start}-{end} ({content_length} 字节)")
                    except Exception as e:
                        print(f"[错误] 发送Range内容失败: {e}")
                        return
            except (ValueError, IndexError) as e:
                print(f"[错误] Range头解析失败: {e}")
                self.send_error(416, "Requested Range Not Satisfiable")
                return
        else:
            # 普通GET请求
            print(f"[普通] 发送完整文件: {file_size} bytes")
            
            self.send_response(200)
            self.send_header('Content-Type', content_type)
            self.send_header('Content-Length', str(file_size))
            self.send_header('Accept-Ranges', 'bytes')
            self.end_headers()
            
            # 发送文件内容
            if send_body:
                try:
                    with open(file_path, 'rb') as f:
                        chunk_size = 65536  # 增大块大小提高效率
                        bytes_sent = 0
                        while True:
                            chunk = f.read(chunk_size)
                            if not chunk:
                                break
                            try:
                                self.wfile.write(chunk)
                                bytes_sent += len(chunk)
                                
                                # 每发送1MB数据检查一次连接状态
                                if bytes_sent % (1024 * 1024) == 0:
                                    self.wfile.flush()
                                    
                            except (ConnectionResetError, BrokenPipeError, OSError) as conn_err:
                                # 客户端断开连接是正常现象，不记录为错误
                                print(f"[信息] 客户端断开连接 (已发送 {bytes_sent}/{file_size} 字节)")
                                return
                            except Exception as e:
                                print(f"[错误] 发送数据时出错: {e}")
                                return
                    print(f"[成功] 文件发送完成 ({file_size} 字节)")
                except Exception as e:
                    print(f"[错误] 发送文件失败: {e}")
                    self.send_error(500, "Internal server error")

    def do_OPTIONS(self):
        # 处理CORS预检请求
        self.send_response(200)
        self.end_headers()

    def log_message(self, format, *args):
        # 自定义日志格式
        print(f"[{self.address_string()}] {format % args}")

class ThreadedHTTPServer(HTTPServer):
    """多线程HTTP服务器"""
    def __init__(self, server_address, RequestHandlerClass):
        super().__init__(server_address, RequestHandlerClass)
        self.allow_reuse_address = True

def main():
    port = 8000
    
    # 检查端口是否可用
    while port < 8010:
        try:
            server = ThreadedHTTPServer(('', port), VideoStreamHandler)
            break
        except OSError as e:
            if e.errno == 10048:  # 端口已被占用
                print(f"端口 {port} 已被占用，尝试 {port + 1}")
                port += 1
            else:
                raise
    else:
        print("无法找到可用端口")
        return
    
    print(f"视频服务器启动在端口 {port}")
    print(f"访问地址: http://localhost:{port}/")
    print(f"视频文件: http://localhost:{port}/videos/demo.mp4")
    print("支持Range请求和断点续传")
    print("按 Ctrl+C 停止服务器")
    
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n服务器已停止")
        server.shutdown()

if __name__ == '__main__':
    main()