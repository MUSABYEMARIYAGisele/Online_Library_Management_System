
pipeline {
    agent any

    tools {
        nodejs 'NodeJS 24.x'
    }

    options {
        timestamps()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo 'Source code downloaded from GitHub'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'npm install --include=dev'
            }
        }

        stage('Build Application') {
            steps {
                sh 'node node_modules/vite/bin/vite.js build'
            }
        }

        stage('Run Automated Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t online-library:${BUILD_NUMBER} -t online-library:latest .'
            }
        }
    }

    post {
        success {
            echo 'Online Library CI pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}
