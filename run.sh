docker build --platform linux/amd64 -t floods-city .

# x86 build
docker build --platform linux/amd64 -t floods-city .



# 2. 이미지를 파일로 저장
docker save floods-city > floods-city.tar

# 이미지 관련 데이터 삭제
docker stop floods-city || true && docker rm floods-city || true && docker rmi floods-city

# 3. 이미지 불러오기
docker load -i ./floods-city.tar
docker stop $(docker ps | grep ':9000' | awk '{print $1}')
# 4. 실행
docker run -d -p 9000:80 --name floods-city floods-city


docker run -d \
  --name geoserver \
  -p 8082:8080 \
  -v geoserver_data:/opt/geoserver_data \
  docker.osgeo.org/geoserver:2.24.x


# 2. GeoServer 이미지를 파일로 저장
docker save docker.osgeo.org/geoserver:2.24.x > geoserver.tar

# 이미지 관련 데이터 삭제
docker stop geoserver || true && docker rm geoserver || true && docker rmi docker.osgeo.org/geoserver:2.24.x

# 3. GeoServer 이미지 불러오기
docker load -i ./geoserver.tar

docker load -i ./floods-city-20241114-x86.tar

# 4. GeoServer 실행 - arm64
docker run -d \
  --name geoserver \
  -p 8082:8080 \
  -v /Users/doheyonkim/data/itzi/geoserver_data:/opt/geoserver_data \
  docker.osgeo.org/geoserver:2.24.x

# 4. GeoServer 실행 - arm64

docker run -d \
  --name geoserver \
  -p 8082:8080 \
  -e GEOSERVER_DATA_DIR=/opt/geoserver_data \
  -e GEOSERVER_ADMIN_USER=admin \
  -e GEOSERVER_ADMIN_PASSWORD=geoserver \
  -v /Users/doheyonkim/data/itzi/geoserver_data:/opt/geoserver_data \
  docker.osgeo.org/geoserver:2.24.x



docker logs geoserver

scp -r -P 50001 ./floods-city.tar dosiwa@182.213.27.103:/home/dosiwa
scp -r -P 50001 ./dist/dosiwa-client-cesium/* dosiwa@182.213.27.103:/home/dosiwa/nginx/html

docker run -d -p 50012:80 -v /home/dosiwa/nginx/html:/usr/share/nginx/html nginx


docker run -d -p 50015:80 floods-city


# shp to geojson
for file in *.shp
do
    ogr2ogr -f "GeoJSON" "${file%.*}.geojson" "$file"
done
