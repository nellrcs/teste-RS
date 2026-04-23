import Product from '../models/Product.js';
import { Op } from 'sequelize';

export const listProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.limit) || 10;
    const limit = Math.min(pageSize, 100);
    const offset = (page - 1) * limit;

    const isAdmin = req.user && req.user.role === 'admin';
    const showInactive = req.query.show_inactive === 'true' && isAdmin;

    const where = {};
    if (!showInactive) {
      where.active = true;
    }

    const { count, rows } = await Product.findAndCountAll({
      where,
      limit,
      offset,
      order: [['name', 'ASC']],
    });

    res.json({
      items: rows,
      total: count,
      page,
      page_size: limit,
      total_pages: Math.ceil(count / limit),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Public users can only see active products
    const isAdmin = req.user && req.user.role === 'admin';
    if (!product.active && !isAdmin) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, sku, stock_quantity, active } = req.body;

    // Validation: Stock quantity >= 0 is handled by Sequelize model validation
    // Validation: SKU uniqueness is handled by Sequelize unique constraint, but we can catch it
    const normalizedSku = sku ? sku.toUpperCase().trim() : '';
    const existingProduct = await Product.findOne({ where: { sku: normalizedSku } });
    if (existingProduct) {
      return res.status(409).json({ message: 'SKU already exists', field: 'sku' });
    }

    const product = await Product.create({ name, sku, stock_quantity, active });
    res.status(201).json(product);
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ message: error.errors[0].message, field: error.errors[0].path });
    }
    res.status(500).json({ message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const { name, sku, stock_quantity, active } = req.body;

    if (sku) {
      const normalizedSku = sku.toUpperCase().trim();
      const existingProduct = await Product.findOne({ 
        where: { 
          sku: normalizedSku,
          id: { [Op.ne]: req.params.id }
        } 
      });
      if (existingProduct) {
        return res.status(409).json({ message: 'SKU already exists', field: 'sku' });
      }
    }

    await product.update({ name, sku, stock_quantity, active });
    res.json(product);
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ message: error.errors[0].message, field: error.errors[0].path });
    }
    res.status(500).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await product.destroy(); // Soft delete because of 'paranoid: true' in model
    res.json({ message: 'Product removed successfully (soft delete)' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
