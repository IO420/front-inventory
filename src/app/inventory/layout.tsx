export default function InventoryLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      {children}
      {modal}
    </div>
  );
}
