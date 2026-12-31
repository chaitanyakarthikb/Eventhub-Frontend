pipeline{
    agent any
    tools {
        nodejs 'Node 26.15.1'
    }
    stages{
        stage("Verify Node") {
            steps {
                sh 'echo $PATH'
                sh 'which node'
                sh 'node --version'
                sh 'npm --version'
            }
        }
        stage("Checkout"){
            steps{
                echo "Checking out eventhub frontend"
                checkout scm
            }
        }

        stage("Install Dependencies"){
            steps{
                echo "Installing Node Dependencies"
                sh 'npm ci'
            }
        }

        stage("Lint"){
            steps{
                echo "Checking Lint issues"
                sh 'npm run lint'
            }
        }

        stage("Run and report Coverage"){
            steps{
                echo "Running and Reporting Test coverage"
                sh 'npm run test:coverage'
            }
        }

        stage("Build"){
            steps{
                echo "Building react application"
                sh 'npm run build'
            }
        }
    }
}
