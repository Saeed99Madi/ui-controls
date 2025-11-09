import { useState } from 'react'
import { Check, Plus, Edit2, Trash2, DollarSign, Tag, Package } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { cn } from '../../lib/utils'

const INITIAL_PRODUCTS = [
  { id: '1', name: 'CRM Professional', price: 99, category: 'CRM', sku: 'CRM-PRO-001' },
  { id: '2', name: 'CRM Enterprise', price: 299, category: 'CRM', sku: 'CRM-ENT-001' },
  { id: '3', name: 'SFA Suite', price: 149, category: 'Sales', sku: 'SFA-STE-001' },
]

const CATEGORIES = ['CRM', 'Sales', 'Analytics', 'Marketing', 'Support']

export function ProductCatalogEditorControl() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS)
  const [mode, setMode] = useState('view') // view | create | edit
  const [editingId, setEditingId] = useState(null)
  const [state, setState] = useState('idle') // idle | saving | success
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'CRM',
    sku: '',
  })

  const handleCreate = () => {
    setMode('create')
    setFormData({ name: '', price: '', category: 'CRM', sku: '' })
  }

  const handleEdit = (product) => {
    setMode('edit')
    setEditingId(product.id)
    setFormData({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      sku: product.sku,
    })
  }

  const handleDelete = (productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId))
  }

  const handleSave = () => {
    setState('saving')
    setTimeout(() => {
      if (mode === 'create') {
        const newProduct = {
          id: Date.now().toString(),
          name: formData.name,
          price: parseFloat(formData.price),
          category: formData.category,
          sku: formData.sku,
        }
        setProducts(prev => [...prev, newProduct])
      } else if (mode === 'edit') {
        setProducts(prev => prev.map(p =>
          p.id === editingId
            ? { ...p, ...formData, price: parseFloat(formData.price) }
            : p
        ))
      }
      setState('success')
      setTimeout(() => {
        setState('idle')
        setMode('view')
        setEditingId(null)
      }, 1500)
    }, 800)
  }

  const handleCancel = () => {
    setMode('view')
    setEditingId(null)
    setFormData({ name: '', price: '', category: 'CRM', sku: '' })
  }

  const isFormValid = formData.name && formData.price && formData.category && formData.sku

  // Success message
  if (state === 'success') {
    return (
      <Card className="border-success bg-success/5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-full bg-success flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-success mb-1">Product Saved</p>
            <p className="text-xs text-muted-foreground">
              {formData.name} {mode === 'create' ? 'added to' : 'updated in'} catalog
            </p>
          </div>
        </div>
      </Card>
    )
  }

  // Create/Edit form
  if (mode === 'create' || mode === 'edit') {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{mode === 'create' ? 'Add New Product' : 'Edit Product'}</CardTitle>
          <CardDescription>Configure product details for catalog</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            <Input
              label="Product Name"
              placeholder="e.g. CRM Professional"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Price (USD)"
                type="number"
                placeholder="99"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
              />

              <Input
                label="SKU"
                placeholder="CRM-PRO-001"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                required
              />
            </div>

            <Select
              label="Category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </Select>
          </div>
        </CardContent>

        <CardFooter className="gap-2">
          <Button
            variant="outline"
            onClick={handleCancel}
            disabled={state === 'saving'}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            loading={state === 'saving'}
            disabled={!isFormValid || state === 'saving'}
            className="flex-1"
          >
            {state === 'saving' ? 'Saving...' : 'Save Product'}
          </Button>
        </CardFooter>
      </Card>
    )
  }

  // View/List mode
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Product Catalog</CardTitle>
            <CardDescription>Manage products and pricing</CardDescription>
          </div>
          <Button size="sm" onClick={handleCreate}>
            <Plus className="w-4 h-4 mr-1" />
            Add Product
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-2">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/50 transition-all duration-[250ms]"
            >
              {/* Icon */}
              <div className="shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Package className="w-5 h-5 text-primary" />
              </div>

              {/* Product info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-sm font-medium text-foreground">{product.name}</p>
                  <Badge className="text-xs">{product.category}</Badge>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-3 h-3" />
                    <span>${product.price}/month</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    <span>{product.sku}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-1">
                <button
                  onClick={() => handleEdit(product)}
                  className="p-2 hover:bg-muted rounded transition-colors"
                >
                  <Edit2 className="w-3 h-3 text-muted-foreground" />
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="p-2 hover:bg-error/10 rounded transition-colors"
                >
                  <Trash2 className="w-3 h-3 text-error" />
                </button>
              </div>
            </div>
          ))}

          {products.length === 0 && (
            <div className="text-center py-8">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-sm text-muted-foreground mb-2">No products yet</p>
              <Button size="sm" onClick={handleCreate}>
                <Plus className="w-4 h-4 mr-1" />
                Add First Product
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
