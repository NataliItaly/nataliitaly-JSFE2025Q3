const Dotenv = require('dotenv-webpack');

module.exports = {
    mode: 'production',

    plugins: [
        new Dotenv({
            path: './.env.production',
            safe: false,
            systemvars: false,
        }),
    ],
};
