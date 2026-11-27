
pipeline {
    agent any

    options {
        skipDefaultCheckout()
    }

    triggers {
        pollSCM('H/2 * * * *')
    }

    stages {
        stage('Clonacion') {
            steps {
                checkout scm
            }
        }

        stage('Instalacion de dependencias') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Pruebas') {
            steps {
                sh 'npm test'
            }
        }

        stage('Construccion') {
            steps {
                sh 'npm run build'
                sh 'ls -lh dist/'
            }
        }

        stage('Despliegue') {
            steps {
                echo 'Despliegue realizado correctamente en ambiente de pruebas'
            }
        }
    }
}
