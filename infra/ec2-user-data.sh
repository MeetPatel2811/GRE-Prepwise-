#!/bin/bash
yum update -y
amazon-linux-extras install docker -y || yum install docker -y
service docker start
usermod -a -G docker ec2-user

# optional: install docker-compose v2
curl -L "https://github.com/docker/compose/releases/download/v2.29.7/docker-compose-linux-x86_64" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose
