export interface NewSupplier {
  name: string;
  phone: string;
  address: string;
  email: string;
  active: boolean;
}

export interface ExistingSupplier extends NewSupplier {
  id: number;
}

export const createInitialSupplier = (): NewSupplier => ({
  name: "",
  phone: "",
  address: "",
  email: "",
  active: true,
});

export const INITIAL_SUPPLIER: NewSupplier = createInitialSupplier();
