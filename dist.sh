# 현재 디렉토리의 /dist/dosiwa-client-cesium 내용을 서버의 임시 위치로 전송
scp -P 9022 -r ./dist/dosiwa-client-cesium dip@211.230.2.71:/home/dip/www


/etc/nginx/conf.d/dip.conf
server {
    listen 80 default_server;
    server_name _;

    root /home/dip/www/dosiwa-client-cesium;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;  # 모든 경로를 index.html로 리다이렉트
    }
}
# 설정 확인
sudo nginx -t

# Nginx 재시작
sudo systemctl restart nginx

# 방화벽 서비스 중지
sudo systemctl stop firewalld
