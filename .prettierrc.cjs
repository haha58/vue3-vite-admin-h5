// export default
module.exports = {
    trailingComma: 'none',
    tabWidth: 4,
    semi: true,
    singleQuote: true,
    jsxSingleQuote: true,
    endOfLine: 'lf',
    printWidth: 120,
    proseWrap: 'never',
    bracketSpacing: false,
    arrowParens: 'always',
    singleAttributePerLine: true,
    bracketSameLine: false,
    overrides: [
        {
            files: '.prettierrc',
            options: {
                parser: 'json'
            }
        }
    ]
};
