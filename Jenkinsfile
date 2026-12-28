
pipeline {
    agent any
    stages {

        stage('install') {
            steps {
                sh 'npm ci'
            }
        }

        stage('test') {
            steps {
                sh 'npm run test:run'
                sh 'npm run coverage'
            }
        }

        stage('sonarqube') {
            steps {
                sh 'npx @sonar/scan'
            }
        }

        stage('build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('deploy') {
            steps {
                echo 'Deploy application'
            }
    }
}
}
