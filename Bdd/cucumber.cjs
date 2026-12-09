module.exports = {
    default: {
        paths: [
            'Bdd/features/*.feature'
        ],

        require: [
            'Bdd/support/hooks.js',
            'Bdd/step-definitions/*.js'
        ],

        format: [
            'progress',
            'html:Bdd/reports/cucumber-report.html',
            'json:Bdd/reports/cucumber-report.json'
        ],

        parallel: 0
    }
};