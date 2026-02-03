APP_NAME := "shop-tz"
IMAGE := "$(APP_NAME):latest"
PORT := "3000"

build:
  docker build -t {{IMAGE}} .

run:
  docker run --rm -p {{PORT}}:3000 --name {{APP_NAME}} {{IMAGE}}

stop:
  docker stop {{APP_NAME}}

logs:
  docker logs -f {{APP_NAME}}
