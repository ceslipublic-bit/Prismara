import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getProduct, getProductQuantities } from '@/api/EcommerceApi';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/hooks/use-toast';
import { ShoppingCart, Loader2, ArrowLeft, CheckCircle, Minus, Plus, XCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const placeholderImage = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzc0MTUxIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzlDQTNBRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4K";

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = useCallback(async () => {
    if (product && selectedVariant) {
      const availableQuantity = selectedVariant.inventory_quantity;
      try {
        await addToCart(product, selectedVariant, quantity, availableQuantity);
        toast({
          title: "Artifact Secured",
          description: `${quantity} x ${product.title} has been added.`,
        });
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Interruption",
          description: error.message,
        });
      }
    }
  }, [product, selectedVariant, quantity, addToCart, toast]);

  const handleQuantityChange = useCallback((amount) => {
    setQuantity(prevQuantity => {
        const newQuantity = prevQuantity + amount;
        if (newQuantity < 1) return 1;
        return newQuantity;
    });
  }, []);

  const handlePrevImage = useCallback(() => {
    if (product?.images?.length > 1) {
      setCurrentImageIndex(prev => prev === 0 ? product.images.length - 1 : prev - 1);
    }
  }, [product?.images?.length]);

  const handleNextImage = useCallback(() => {
    if (product?.images?.length > 1) {
      setCurrentImageIndex(prev => prev === product.images.length - 1 ? 0 : prev + 1);
    }
  }, [product?.images?.length]);

  const handleVariantSelect = useCallback((variant) => {
    setSelectedVariant(variant);

    if (variant.image_url && product?.images?.length > 0) {
      const imageIndex = product.images.findIndex(image => image.url === variant.image_url);

      if (imageIndex !== -1) {
        setCurrentImageIndex(imageIndex);
      }
    }
  }, [product?.images]);

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
        setError(null);
        const fetchedProduct = await getProduct(id);

        const quantitiesResponse = await getProductQuantities({
          fields: 'inventory_quantity',
          product_ids: [fetchedProduct.id]
        });

        const variantQuantityMap = new Map();
        quantitiesResponse.variants.forEach(variant => {
          variantQuantityMap.set(variant.id, variant.inventory_quantity);
        });

        const productWithQuantities = {
          ...fetchedProduct,
          variants: fetchedProduct.variants.map(variant => ({
            ...variant,
            inventory_quantity: variantQuantityMap.get(variant.id) ?? variant.inventory_quantity
          }))
        };

        setProduct(productWithQuantities);

        if (productWithQuantities.variants && productWithQuantities.variants.length > 0) {
          setSelectedVariant(productWithQuantities.variants[0]);
        }
      } catch (err) {
        setError(err.message || 'Failed to load artifact details');
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[70vh] bg-background">
        <Loader2 className="h-12 w-12 text-primary animate-spin opacity-50" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-5xl mx-auto px-6 pt-32 pb-24 min-h-[70vh]">
        <Link to="/store" className="inline-flex items-center gap-3 text-muted-foreground hover:text-primary transition-luxury mb-12 tracking-widest uppercase text-xs">
          <ArrowLeft size={16} /> Return to Vault
        </Link>
        <div className="text-center text-accent p-16 bg-card border border-border rounded-2xl">
          <XCircle className="mx-auto h-12 w-12 mb-6 opacity-50" />
          <p className="font-serif text-xl">{error || 'Artifact not found'}</p>
        </div>
      </div>
    );
  }

  const price = selectedVariant?.sale_price_formatted ?? selectedVariant?.price_formatted;
  const originalPrice = selectedVariant?.price_formatted;
  const availableStock = selectedVariant ? selectedVariant.inventory_quantity : 0;
  const isStockManaged = selectedVariant?.manage_inventory ?? false;
  const canAddToCart = !isStockManaged || quantity <= availableStock;

  const currentImage = product.images[currentImageIndex];
  const hasMultipleImages = product.images.length > 1;

  return (
    <>
      <Helmet>
        <title>{product.title} | Prismara Artifacts</title>
        <meta name="description" content={product.description?.substring(0, 160) || product.title} />
      </Helmet>
      
      <div className="relative min-h-screen bg-background pt-32 pb-32">
        {/* Luxury subtle background texture */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-screen">
          <img src="https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/fdb145984920a1531821d7e403a63bd8.jpg" alt="" className="w-full h-full object-cover" />
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <Link to="/store" className="inline-flex items-center gap-3 text-muted-foreground hover:text-primary transition-luxury mb-12 tracking-widest uppercase text-xs group">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Return to Vault
          </Link>
          
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            
            {/* Image Gallery */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} 
              className="lg:col-span-7 flex flex-col gap-6"
            >
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-card border border-white/5 shadow-2xl group">
                <img
                  src={!currentImage?.url ? placeholderImage : currentImage.url}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 mix-blend-luminosity group-hover:mix-blend-normal"
                />

                {hasMultipleImages && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-6 top-1/2 -translate-y-1/2 bg-background/50 backdrop-blur-md border border-white/10 hover:border-primary/50 hover:text-primary text-foreground p-3 rounded-full transition-luxury opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-6 top-1/2 -translate-y-1/2 bg-background/50 backdrop-blur-md border border-white/10 hover:border-primary/50 hover:text-primary text-foreground p-3 rounded-full transition-luxury opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}

                {product.ribbon_text && (
                  <div className="absolute top-6 left-6 bg-accent text-accent-foreground text-xs tracking-widest uppercase font-medium px-4 py-2 rounded-sm shadow-xl">
                    {product.ribbon_text}
                  </div>
                )}
              </div>

              {hasMultipleImages && (
                <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-luxury ${
                        index === currentImageIndex ? 'border-primary shadow-[0_0_15px_rgba(212,175,55,0.3)]' : 'border-transparent opacity-50 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={!image.url ? placeholderImage : image.url}
                        alt={`${product.title} ${index + 1}`}
                        className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-luxury"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} 
              className="lg:col-span-5 flex flex-col"
            >
              <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4 leading-tight">{product.title}</h1>
              <p className="text-xl text-muted-foreground font-light mb-8 italic">{product.subtitle}</p>

              <div className="flex items-baseline gap-4 mb-10 pb-10 border-b border-border">
                <span className="text-3xl font-serif text-primary">{price}</span>
                {selectedVariant?.sale_price_in_cents && (
                  <span className="text-xl text-muted-foreground line-through opacity-70">{originalPrice}</span>
                )}
              </div>

              <div className="prose prose-invert prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:font-light mb-10" dangerouslySetInnerHTML={{ __html: product.description }} />

              {product.variants.length > 1 && (
                <div className="mb-10">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-foreground mb-4 opacity-60">Variant</h3>
                  <div className="flex flex-wrap gap-3">
                    {product.variants.map(variant => (
                      <Button
                        key={variant.id}
                        variant={selectedVariant?.id === variant.id ? 'default' : 'outline'}
                        onClick={() => handleVariantSelect(variant)}
                        className={`transition-luxury px-6 ${selectedVariant?.id === variant.id ? 'bg-primary text-primary-foreground border-primary glow-primary' : 'border-border'}`}
                      >
                        {variant.title}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center gap-6 mt-auto pt-8">
                <div className="flex items-center border border-border rounded-md h-12 bg-background/50">
                  <button onClick={() => handleQuantityChange(-1)} className="px-5 h-full text-muted-foreground hover:text-primary transition-luxury flex items-center justify-center"><Minus size={14} /></button>
                  <span className="w-8 text-center text-foreground font-medium">{quantity}</span>
                  <button onClick={() => handleQuantityChange(1)} className="px-5 h-full text-muted-foreground hover:text-primary transition-luxury flex items-center justify-center"><Plus size={14} /></button>
                </div>
                
                <Button 
                  onClick={handleAddToCart} 
                  size="lg" 
                  className="flex-1 h-12 tracking-widest uppercase text-xs"
                  disabled={!canAddToCart || !product.purchasable}
                >
                  <ShoppingCart className="mr-3 h-4 w-4" /> Acquire Artifact
                </Button>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                {isStockManaged && canAddToCart && product.purchasable && (
                  <p className="text-xs tracking-widest uppercase text-secondary flex items-center gap-2">
                    <CheckCircle size={14} /> {availableStock} Pieces Remaining
                  </p>
                )}

                {isStockManaged && !canAddToCart && product.purchasable && (
                  <p className="text-xs tracking-widest uppercase text-accent flex items-center gap-2">
                    <XCircle size={14} /> Limited Stock: Only {availableStock} left
                  </p>
                )}

                {!product.purchasable && (
                  <p className="text-xs tracking-widest uppercase text-muted-foreground flex items-center gap-2">
                    <XCircle size={14} /> Currently Unavailable
                  </p>
                )}
              </div>

              {product.additional_info?.length > 0 && (
                <div className="mt-16 space-y-8 pt-10 border-t border-border">
                  {product.additional_info
                    .sort((a, b) => a.order - b.order)
                    .map((info) => (
                      <div key={info.id}>
                        <h3 className="text-sm font-serif tracking-widest text-foreground mb-4 uppercase">{info.title}</h3>
                        <div className="prose prose-invert prose-sm prose-p:text-muted-foreground prose-p:font-light" dangerouslySetInnerHTML={{ __html: info.description }} />
                      </div>
                    ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetailPage;