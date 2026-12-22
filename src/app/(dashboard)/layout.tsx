export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        margin: "1vh 2vw",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}
//IO
