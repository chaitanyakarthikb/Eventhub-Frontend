pipeline{
    agent any
    tools {
        nodejs 'Node 26.15.1'
    }
    stages{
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

        stage("Fetch Latest Main branch"){
            steps{
                echo "Fetching Latest Main Branch"
                sh "git fetch origin +refs/heads/main:refs/remotes/origin/main"
            }
        }

        stage("Check for 80% line coverage against newly introduced lines"){
            steps{
                echo "Checking for 80% line coverage"
                sh "/opt/diff-cover-env/bin/diff-cover coverage/lcov.info --compare-branch=origin/main --fail-under=80"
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
