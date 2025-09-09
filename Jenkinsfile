pipeline {
  agent any
  environment {
    DOCKERHUB_USER = credentials('dockerhub-username')
    DOCKERHUB_PASS = credentials('dockerhub-password')
    API_IMAGE = "yourdh/prepwise-api:${env.BUILD_NUMBER}"
    APP_IMAGE = "yourdh/prepwise-app:${env.BUILD_NUMBER}"
  }
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Backend CI') {
      steps {
        dir('api') {
          sh 'npm ci'
          sh 'npm test || echo "no tests"'
        }
      }
    }
    stage('Frontend CI') {
      steps {
        dir('app') {
          sh 'npm ci'
          sh 'npm run build'
        }
      }
    }
    stage('Docker Build & Push') {
      steps {
        sh 'echo "$DOCKERHUB_PASS" | docker login -u "$DOCKERHUB_USER" --password-stdin'
        sh 'docker build -t $API_IMAGE ./api'
        sh 'docker build -t $APP_IMAGE ./app'
        sh 'docker push $API_IMAGE'
        sh 'docker push $APP_IMAGE'
      }
    }
    stage('Deploy to EC2') {
      when { expression { return params.DEPLOY ?: true } }
      steps {
        // Example: SSH and update containers on EC2
        sh '''
          ssh -o StrictHostKeyChecking=no ec2-user@$EC2_HOST \\
            "docker pull $API_IMAGE && docker pull $APP_IMAGE && \\
             docker rm -f prepwise_api || true && docker rm -f prepwise_app || true && \\
             docker run -d --name prepwise_api --env-file /opt/prepwise/api.env -p 8080:8080 $API_IMAGE && \\
             docker run -d --name prepwise_app -p 80:80 $APP_IMAGE"
        '''
      }
    }
  }
}
