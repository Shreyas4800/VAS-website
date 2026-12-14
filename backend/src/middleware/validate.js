const { AppError } = require('./errors');

function validate(schema, target = 'body') {
  return (req, res, next) => {
    const result = schema.safeParse(req[target]);
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({ field: issue.path.join('.'), message: issue.message }));
      return next(new AppError(400, 'Please check the submitted information', 'VALIDATION_ERROR', details));
    }
    if (target === 'query') req.validatedQuery = result.data;
    else req[target] = result.data;
    return next();
  };
}

module.exports = validate;
