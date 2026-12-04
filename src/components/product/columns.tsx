import Image from "next/image";
import { Column } from "../Table/Grid/interfaceTable";
import { Product } from "@/types/product";

export const tableProduct = (
  onTransferClick: (row: Product) => void,
): Column<Product>[] => [
  {
    key: "image",
    label: "Imagen",
    align: "center",
    editable: false,
    width: "60px",
    image: true,
  },
  { key: "name", label: "Producto", align: "start", editable: false },
  {
    key: "brand",
    label: "Marca",
    align: "center",
    editable: false,
    width: "20%",
  },
  {
    key: "location",
    label: "Ubicacion",
    align: "center",
    editable: false,
    width: "100px",
  },
  {
    key: "quantity",
    label: "Cantidad",
    align: "center",
    editable: false,
    width: "100px",
  },
  {
    key: "price",
    label: "Precio",
    align: "end",
    editable: false,
    width: "100px",
    type: "money",
  },
  {
    key: "sale",
    label: "Venta",
    align: "center",
    editable: true,
    width: "50px",
    render: (_, row) => {
      const disabled = !row.id_product;

      return (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onTransferClick(row);
          }}
          disabled={disabled}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            width: "29px",
            height: "29px",
            opacity: disabled ? 0.5 : 1,
            cursor: disabled ? "not-allowed" : "pointer",
          }}
        >
          <Image
            style={{ filter: "invert(1)" }}
            src={"/shopcar.png"}
            width={20}
            height={20}
            alt="shopcar"
          ></Image>
        </button>
      );
    },
  },
];
