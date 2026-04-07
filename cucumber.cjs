    module.exports = {
  default: {
    require: ['src/step-definitions/**/*.ts',
      'src/hooks/**/*.ts'
    ],
    requireModule: ['ts-node/register'],
    paths: ['src/features/**/*.feature'],
    format: ['progress']
  }
};