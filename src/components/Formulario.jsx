import React, { useState } from 'react';
import { X, Plus, Image as ImageIcon } from 'lucide-react';

const AddTshirtForm = ({ onClose, onAddProduct }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    sizes: ['S', 'M', 'L', 'XL'], // Tallas para franelas
    colors: ['#000000', '#FFFFFF', '#3B82F6', '#EF4444'], // Colores para franelas
    isNew: true,
    imageUrl: '',
    stock: '',
    material: '', // Nuevo campo para material
    careInstructions: '' // Nuevo campo para instrucciones de cuidado
  });

  const [newSize, setNewSize] = useState('');
  const [newColor, setNewColor] = useState('#000000');
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Limpiar error del campo
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const addSize = () => {
    if (newSize && !formData.sizes.includes(newSize)) {
      setFormData(prev => ({
        ...prev,
        sizes: [...prev.sizes, newSize]
      }));
      setNewSize('');
    }
  };

  const removeSize = (sizeToRemove) => {
    setFormData(prev => ({
      ...prev,
      sizes: prev.sizes.filter(size => size !== sizeToRemove)
    }));
  };

  const addColor = () => {
    if (newColor && !formData.colors.includes(newColor)) {
      setFormData(prev => ({
        ...prev,
        colors: [...prev.colors, newColor]
      }));
      setNewColor('#000000');
    }
  };

  const removeColor = (colorToRemove) => {
    setFormData(prev => ({
      ...prev,
      colors: prev.colors.filter(color => color !== colorToRemove)
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'El nombre de la franela es requerido';
    if (!formData.category.trim()) newErrors.category = 'La categoría es requerida';
    if (!formData.price || formData.price <= 0) newErrors.price = 'El precio debe ser mayor a 0';
    if (!formData.description.trim()) newErrors.description = 'La descripción es requerida';
    if (formData.sizes.length === 0) newErrors.sizes = 'Debe agregar al menos una talla';
    if (formData.colors.length === 0) newErrors.colors = 'Debe agregar al menos un color';
    if (!formData.stock || formData.stock < 0) newErrors.stock = 'El stock debe ser un número válido';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const product = {
        ...formData,
        id: Date.now(),
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        createdAt: new Date().toISOString()
      };
      
      onAddProduct(product);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Agregar Nueva Franela</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Columna Izquierda - Imagen y detalles visuales */}
            <div className="space-y-6">
              {/* Imagen del producto - AQUÍ PUEDES SUBIR O PEGAR URL DE IMAGEN */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  IMAGEN DE LA FRANELA
                </label>
                <div className="bg-gradient-to-br from-gray-900 to-gray-700 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[300px]">
                  {formData.imageUrl ? (
                    <div className="relative w-full">
                      <img
                        src={formData.imageUrl}
                        alt="T-shirt preview"
                        className="w-full h-64 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, imageUrl: '' }))}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="text-center text-white">
                      <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-sm opacity-75 mb-3">
                        {/* INSTRUCCIÓN: Aquí puedes pegar la URL de tu imagen */}
                        Sube una imagen o pega una URL
                      </p>
                      <input
                        type="text"
                        name="imageUrl"
                        value={formData.imageUrl}
                        onChange={handleChange}
                        placeholder="Ej: https://midominio.com/franela-negra.jpg"
                        className="w-full px-3 py-2 rounded-lg text-gray-900 text-sm"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Estado NEW */}
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="isNew"
                    checked={formData.isNew}
                    onChange={handleChange}
                    className="w-4 h-4 text-red-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Marcar como NUEVO producto</span>
                </label>
              </div>
            </div>

            {/* Columna Derecha - Detalles del producto */}
            <div className="space-y-5">
              {/* Nombre del producto */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  NOMBRE DE LA FRANELA *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ej: Essential Cotton T-Shirt"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Categoría y precio */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    CATEGORÍA *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black ${
                      errors.category ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Seleccionar categoría</option>
                    <option value="Men's Casual Wear">Casual Hombre</option>
                    <option value="Women's Casual Wear">Casual Mujer</option>
                    <option value="Premium Collection">Colección Premium</option>
                  </select>
                  {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    PRECIO ($) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="29.99"
                    step="0.01"
                    min="0"
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black ${
                      errors.price ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
                </div>
              </div>

              {/* Material y Stock */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    MATERIAL
                  </label>
                  <input
                    type="text"
                    name="material"
                    value={formData.material}
                    onChange={handleChange}
                    placeholder="Ej: 100% Algodón"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    STOCK DISPONIBLE *
                  </label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    placeholder="100"
                    min="0"
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black ${
                      errors.stock ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.stock && <p className="text-red-500 text-xs mt-1">{errors.stock}</p>}
                </div>
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  DESCRIPCIÓN *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Descripción detallada de la franela..."
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black resize-none ${
                    errors.description ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
              </div>

              {/* Instrucciones de cuidado */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  INSTRUCCIONES DE CUIDADO
                </label>
                <textarea
                  name="careInstructions"
                  value={formData.careInstructions}
                  onChange={handleChange}
                  rows="2"
                  placeholder="Ej: Lavar a máquina en frío, no usar blanqueador, secar a la sombra..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black resize-none"
                />
              </div>

              {/* Tallas */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  TALLAS DISPONIBLES *
                </label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newSize}
                    onChange={(e) => setNewSize(e.target.value.toUpperCase())}
                    placeholder="Ej: M, L, XL"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  />
                  <button
                    type="button"
                    onClick={addSize}
                    className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" /> Agregar
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.sizes.map((size) => (
                    <span
                      key={size}
                      className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-lg text-sm"
                    >
                      {size}
                      <button
                        type="button"
                        onClick={() => removeSize(size)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                {errors.sizes && <p className="text-red-500 text-xs mt-1">{errors.sizes}</p>}
              </div>

              {/* Colores */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  COLORES DISPONIBLES *
                </label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="color"
                    value={newColor}
                    onChange={(e) => setNewColor(e.target.value)}
                    className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={addColor}
                    className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" /> Agregar color
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {formData.colors.map((color) => (
                    <div key={color} className="relative group">
                      <div
                        className="w-10 h-10 rounded-full border-2 border-gray-300 cursor-pointer"
                        style={{ backgroundColor: color, border: color === '#FFFFFF' ? '1px solid #e5e7eb' : '2px solid #e5e7eb' }}
                      />
                      <button
                        type="button"
                        onClick={() => removeColor(color)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
                {errors.colors && <p className="text-red-500 text-xs mt-1">{errors.colors}</p>}
              </div>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex gap-4 justify-end mt-8 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 rounded-full font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-8 py-3 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Agregar Franela
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTshirtForm;