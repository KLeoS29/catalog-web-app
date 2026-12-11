import CatalogHeader from "../components/CatalogHeader";
import CatalogNotifications from "../components/CatalogNotifications";
import ProductCatalog from "../components/ProductCatalog";
import ProductForm from "../components/ProductForm";
import { useCatalog } from "../hooks/useCatalog";

export default function CatalogPage() {
  const catalog = useCatalog();

  return (
    <main className="app-shell min-h-screen px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <CatalogHeader
          onAddProduct={catalog.openCreateForm}
          productCount={catalog.products.length}
        />
        <CatalogNotifications
          formError={catalog.formError}
          successMessage={catalog.successMessage}
        />
        <ProductForm
          editingProduct={catalog.editingProduct}
          fieldErrors={catalog.fieldErrors}
          formData={catalog.formData}
          isOpen={catalog.isFormOpen}
          isSaving={catalog.isSaving}
          onClose={catalog.closeForm}
          onFieldChange={catalog.updateFormField}
          onSubmit={catalog.handleSubmit}
        />
        <ProductCatalog
          categories={catalog.categories}
          deletingId={catalog.deletingId}
          isLoading={catalog.isLoading}
          isSaving={catalog.isSaving}
          loadError={catalog.loadError}
          onCategoryChange={catalog.setSelectedCategory}
          onDelete={catalog.handleDelete}
          onEdit={catalog.openEditForm}
          onRetry={() => void catalog.loadProducts()}
          productCount={catalog.products.length}
          selectedCategory={catalog.selectedCategory}
          visibleProducts={catalog.visibleProducts}
        />
      </div>
    </main>
  );
}
