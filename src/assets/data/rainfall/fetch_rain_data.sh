#!/bin/bash

cities=("goesan" "danyang" "boeun" "yeongdong" "okcheon" "eumseong" "jecheon" "jeungpyeong" "jincheon" "cheongju" "chungju")
output_dir="./rain_data"

# rain_data 폴더가 없으면 생성
[ ! -d "$output_dir" ] && mkdir "$output_dir"

cd "$output_dir" || exit 1  # rain_data 디렉토리로 이동, 실패하면 종료

while true; do
    for city in "${cities[@]}"; do
        response=$(curl -s "http://182.213.27.103:50017/rain?cityinfo=$city")
        echo "$response" > "${city}.json"
        echo "Updated: ${city}.json"
    done
    sleep 5
done
