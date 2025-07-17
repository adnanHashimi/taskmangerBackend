const Joi = require("joi");

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const taskCreateSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().allow("", null),
  status: Joi.string().valid("pending", "completed").optional(),
});

const taskUpdateSchema = Joi.object({
  title: Joi.string(),
  description: Joi.string().allow("", null),
  status: Joi.string().valid("pending", "completed"),
}).min(1);

const idSchema = Joi.object({ id: Joi.string().hex().length(24).required() });

exports.validateTaskCreate = validate(taskCreateSchema);
exports.validateTaskUpdate = validate(taskUpdateSchema);
exports.validateTaskId = (req, res, next) => {
  const { error } = idSchema.validate(req.params);
  if (error) {
    return res.status(400).json({ message: "Invalid task ID format" });
  }
  next();
};
