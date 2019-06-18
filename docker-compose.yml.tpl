acewebapp:
    image: docker.si.cnr.it/##{CONTAINER_ID}##
    environment:
      GATEWAY_HOST: "gateway"
      SERVICE_NAME: ##{SERVICE_NAME}##
    labels:
      - SERVICE_NAME=##{SERVICE_NAME}##
    web:
  		links:
      		- acezuulservermaster_zuulserver_1:gateway
    mem_limit: 200M
