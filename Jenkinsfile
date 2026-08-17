pipeline {
    agent any

    parameters {
        string(name: 'BASE_URL', defaultValue: 'https://platinumcinemas-dashboard.nuviotech.co/#/login', description: 'Dashboard URL to test')
        string(name: 'DASHBOARD_USERNAME', defaultValue: '', description: 'Login username')
        password(name: 'DASHBOARD_PASSWORD', defaultValue: '', description: 'Login password')
    }

    environment {
        BASE_URL            = "${params.BASE_URL}"
        DASHBOARD_USERNAME  = "${params.DASHBOARD_USERNAME}"
        DASHBOARD_PASSWORD  = "${params.DASHBOARD_PASSWORD}"
    }

    stages {
        stage('Install') {
            steps {
                sh 'npm ci'
                sh 'npx playwright install --with-deps chromium'
            }
        }

        stage('Test') {
            steps {
                sh 'npx playwright test'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
            // Requires the "HTML Publisher" Jenkins plugin; remove if not installed.
            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
            ])
        }
    }
}
