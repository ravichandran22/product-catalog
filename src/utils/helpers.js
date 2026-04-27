import { useEffect, useState } from "react";

export const storageKeys = {
  themeMode: "catalog-theme-mode",
  favorites: "catalog-favorites",
  compare: "catalog-compare",
  recent: "catalog-recently-viewed",
};

export const categoryMeta = {
  Cars: {
    description: "Performance machines, rugged SUVs, and aspirational daily drivers.",
    gradient: "linear-gradient(135deg, rgba(99,102,241,0.24), rgba(6,182,212,0.14))",
  },
  Bikes: {
    description: "Track-ready superbikes, cruisers, and adventure-first builds.",
    gradient: "linear-gradient(135deg, rgba(16,185,129,0.24), rgba(6,182,212,0.14))",
  },
  Phones: {
    description: "Flagship smartphones focused on imaging, speed, and premium feel.",
    gradient: "linear-gradient(135deg, rgba(244,63,94,0.24), rgba(99,102,241,0.14))",
  },
  Computers: {
    description: "Creator laptops, gaming rigs, and premium mobile workstations.",
    gradient: "linear-gradient(135deg, rgba(245,158,11,0.24), rgba(99,102,241,0.14))",
  },
};

export const categoryOrder = ["Cars", "Bikes", "Phones", "Computers"];

export const slugify = (value) =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const getTopProperties = (item, limit = 2) => item.itemprops.slice(0, limit);

export const groupByCategory = (items) =>
  items.reduce((accumulator, item) => {
    const current = accumulator[item.category] || [];
    current.push(item);
    accumulator[item.category] = current;
    return accumulator;
  }, {});

export const filterAndSortProducts = (products, { search, category, sort }) => {
  const normalizedSearch = search.trim().toLowerCase();

  const filtered = products.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;

    const matchesSearch =
      !normalizedSearch ||
      item.itemname.toLowerCase().includes(normalizedSearch) ||
      item.category.toLowerCase().includes(normalizedSearch) ||
      item.itemprops.some(
        (prop) =>
          prop.label.toLowerCase().includes(normalizedSearch) ||
          prop.value.toLowerCase().includes(normalizedSearch)
      );

    return matchesCategory && matchesSearch;
  });

  return [...filtered].sort((left, right) => {
    if (sort === "za") {
      return right.itemname.localeCompare(left.itemname);
    }

    return left.itemname.localeCompare(right.itemname);
  });
};

export const getSimilarProducts = (products, selectedItem, limit = 4) =>
  products
    .filter(
      (item) => item.category === selectedItem.category && item.id !== selectedItem.id
    )
    .slice(0, limit);

export const getPropertyMap = (item) =>
  item.itemprops.reduce((accumulator, prop) => {
    accumulator[prop.label] = prop.value;
    return accumulator;
  }, {});

export const readStorage = (key, fallbackValue) => {
  if (typeof window === "undefined") {
    return fallbackValue;
  }

  try {
    const storedValue = window.localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : fallbackValue;
  } catch {
    return fallbackValue;
  }
};

export const writeStorage = (key, value) => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
};

export const usePersistentState = (key, initialValue) => {
  const [value, setValue] = useState(() => readStorage(key, initialValue));

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  return [value, setValue];
};

export const copyToClipboard = async (value) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return true;
  }

  const textArea = document.createElement("textarea");
  textArea.value = value;
  document.body.appendChild(textArea);
  textArea.select();
  document.execCommand("copy");
  document.body.removeChild(textArea);
  return true;
};
