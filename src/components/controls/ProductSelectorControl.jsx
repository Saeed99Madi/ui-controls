import { useState } from 'react'
import { Check, Plus, Minus, Search } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/utils'

const PRODUCTS = [
  { id: 'crm-pro', name: 'CRM Professional', price: 99, category: 'CRM' },
  { id: 'crm-ent', name: 'CRM Enterprise', price: 299, category: 'CRM' },
  { id: 'sfa-suite', name: 'SFA Suite', price: 149, category: 'Sales' },
  { id: 'analytics', name: 'Analytics Pro', price: 79, category: 'Analytics' },
]

export function ProductSelectorControl() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProducts, setSelectedProducts] = useState({})
  const [state, setState] = useState('empty') // empty | loading | success

  const filteredProducts = PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleQuantityChange = (productId, delta) => {
    setSelectedProducts(prev => {
      const currentQty = prev[productId] || 0
      const newQty = Math.max(0, currentQty + delta)

      if (newQty === 0) {
        const { [productId]: removed, ...rest } = prev
        return rest
      }

      return { ...prev, [productId]: newQty }
    })
  }

  const handleAddProducts = () => {
    setState('loading')
    setTimeout(() => {
      setState('success')
      setTimeout(() => {
        setState('empty')
        setSelectedProducts({})
      }, 2500)
    }, 1000)
  }

  const totalSelected = Object.keys(selectedProducts).length
  const totalItems = Object.values(selectedProducts).reduce((sum, qty) => sum + qty, 0)

  if (state === 'success') {
    return (
      <Card className="border-success bg-success/5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-full bg-success flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-success mb-1">Products Added</p>
            <p className="text-xs text-muted-foreground">
              {totalItems} items from {totalSelected} product{totalSelected !== 1 ? 's' : ''} added to opportunity
            </p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add Products</CardTitle>
        <CardDescription>Select products and quantities for this opportunity</CardDescription>

        {/* Search */}
        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm rounded border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-2 max-h-[300px] overflow-y-auto">
          {filteredProducts.map((product) => {
            const quantity = selectedProducts[product.id] || 0
            const isSelected = quantity > 0

            return (
              <div
                key={product.id}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg border transition-all duration-[250ms]",
                  isSelected
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50 hover:bg-muted/50"
                )}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground">{product.name}</p>
                    <Badge className="text-xs">{product.category}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    ${product.price}/month
                  </p>
                </div>

                {/* Quantity controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQuantityChange(product.id, -1)}
                    disabled={quantity === 0}
                    className="w-7 h-7 rounded border border-border flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <Minus className="w-3 h-3" />
                  </button>

                  <span className="w-8 text-center text-sm font-medium">
                    {quantity}
                  </span>

                  <button
                    onClick={() => handleQuantityChange(product.id, 1)}
                    className="w-7 h-7 rounded border border-primary bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                  >
                    <Plus className="w-3 h-3 text-primary" />
                  </button>
                </div>
              </div>
            )
          })}

          {filteredProducts.length === 0 && (
            <div className="text-center py-8">
              <p className="text-sm text-muted-foreground">No products found</p>
            </div>
          )}
        </div>
      </CardContent>

      {totalSelected > 0 && (
        <CardFooter className="flex-col gap-2">
          <div className="w-full flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Selected:</span>
            <span className="font-medium">{totalItems} items ({totalSelected} products)</span>
          </div>
          <Button
            onClick={handleAddProducts}
            loading={state === 'loading'}
            className="w-full"
          >
            {state === 'loading' ? 'Adding...' : 'Add Products'}
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
