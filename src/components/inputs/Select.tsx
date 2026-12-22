"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

import { apiServerRequest } from "@/actions/private/apiConfig/config";
import style from "./Search.module.css";

interface Props<T> {
  onSearch: (id: number) => void;
  title: string;
  placeHolder: string;
  url: string;
  idKey: keyof T;
  labelKey?: keyof T;
}

function SelectInner<T extends Record<string, any>>({
  onSearch,
  title,
  placeHolder,
  url,
  idKey,
  labelKey = "name" as keyof T,
}: Props<T>) {
  const [data, setData] = useState<T[]>([]);
  const [selected, setSelected] = useState<T | null>(null);

  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const paramPartida = Number(searchParams.get(`${placeHolder}`)) || 0;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const response = await apiServerRequest<T[]>(`${url}`);
      setData(response.data ?? []);
      setLoading(false);
    };

    fetchData();
  }, [url]);

  useEffect(() => {
    if (paramPartida && data.length > 0) {
      const item = data.find((e) => Number(e[idKey]) === paramPartida);
      if (item) {
        setSelected(item);
        onSearch(Number(item[idKey]));
      }
    }
  }, [paramPartida, data, idKey]);

  const dataFiltered = data.filter((item) => {
    const texto = search.toLowerCase();

    return String(item[labelKey] ?? "")
      .toLowerCase()
      .includes(texto);
  });

  const handleSelectOption = (item: T) => {
    const itemId = Number(item[idKey]);
    setSelected(item);
    onSearch(itemId);
    setOpen(false);

    const params = new URLSearchParams(searchParams.toString());
    if (itemId === 0) {
      params.delete(placeHolder);
    } else {
      params.set(placeHolder, String(itemId));
    }

    router.push(`${pathname}?${params.toString()}`);
    setSearch("");
  };

  return (
    <section className={`${style.inputContainer} ${style.column}`}>
      <label>
        {title}
        <span>*</span>
      </label>

      <div
        ref={containerRef}
        className={`${style.customSelect} ${open ? `${style.open}` : ""} ${
          loading ? style.disabled : ""
        }`}
      >
        <div
          className={`${style.selectHeader}`}
          onClick={() => !loading && setOpen(!open)}
        >
          {open ? (
            <input
              autoFocus
              type="text"
              placeholder={`Buscar ${placeHolder}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className={style.inputSelect}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  const firstOption = dataFiltered[0];
                  if (firstOption) handleSelectOption(firstOption);
                }
              }}
            />
          ) : selected ? (
            <span>{String(selected[labelKey])}</span>
          ) : (
            <span className={style.placeholder}>
              {loading
                ? `Cargando ${placeHolder}...`
                : `Seleccione ${placeHolder}`}
            </span>
          )}
          <span
            className={`${style.arrow} ${open ? style.up : style.down}`}
          ></span>
        </div>

        {open && (
          <div className={style.options} style={{ bottom: "auto" }}>
            {dataFiltered.length === 0 && (
              <div className={`${style.option} ${style.disabled}`}>
                No se encontraron disponibles
              </div>
            )}

            {dataFiltered.map((item) => {
              const itemId = Number(item[idKey]);
              return (
                <div
                  key={itemId}
                  className={style.option}
                  onClick={() => handleSelectOption(item)}
                >
                  {String(item[labelKey])}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default function Select<T extends Record<string, any>>(props: Props<T>) {
  return (
    <Suspense
      fallback={
        <section className={`${style.inputContainer} ${style.column}`}>
          <label>
            {props.title}
            <span>*</span>
          </label>
          <div className={`${style.customSelect} ${style.disabled}`}>
            <div className={style.selectHeader}>
              <span className={style.placeholder}>
                Cargando {props.placeHolder}...
              </span>
              <span className={`${style.arrow} ${style.down}`}></span>
            </div>
          </div>
        </section>
      }
    >
      <SelectInner {...props} />
    </Suspense>
  );
}
//IO