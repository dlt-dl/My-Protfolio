import http.server
import socketserver
import os
import re
from typing import Any

class RangeHandler(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.translate_path(self.path)
        if not os.path.isfile(path):
            return super().send_head()

        size = os.path.getsize(path)
        range_header = self.headers.get('Range')
        start = 0
        end = size - 1
        code = 200

        if range_header:
            m = re.match(r'bytes=(\d*)-(\d*)', range_header)
            if m and (m.group(1) or m.group(2)):
                a, b = m.groups()
                if a:
                    start = int(a)
                    if b:
                        end = int(b)
                else:
                    start = max(0, size - int(b))
                    end = size - 1
                code = 206
                if start >= size:
                    self.send_response(416)
                    self.send_header('Content-Range', 'bytes */%d' % size)
                    self.end_headers()
                    return None

        f = open(path, 'rb')
        length = end - start + 1
        self.send_response(code)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Accept-Ranges', 'bytes')
        if code == 206:
            self.send_header('Content-Range', 'bytes %d-%d/%d' % (start, end, size))
        self.send_header('Content-Length', str(length))
        self.end_headers()
        if self.command == 'HEAD':
            f.close()
            return None
        f.seek(start)
        return f

    def log_message(self, format: str, *args: Any) -> None:
        super().log_message(format, *args)

os.chdir(r'C:\Users\loges\OneDrive\Documents\Default Project')

with socketserver.ThreadingTCPServer(('', 8000), RangeHandler) as httpd:
    httpd.allow_reuse_address = True
    httpd.serve_forever()
