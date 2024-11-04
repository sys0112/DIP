docker build -t floods-city .
docker load -i flodding-clinet.tar

docker run -d -p 9000:80 floods-city

docker run -d \
  --name geoserver \
  -p 50011:8080 \
  -v geoserver_data:/opt/geoserver_data \
  docker.osgeo.org/geoserver:2.24.x





