import React, { useState, useEffect } from "react";
import "./home_api.css";

const HomeApi = () => {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProdutos();
  }, []);

  const fetchProdutos = async () => {
    try {
      const response = await fetch("http://172.19.0.49/pizzariaoficial/api/v1/produto");

      if (!response.ok) {
        throw new Error("Erro ao buscar produtos");
      }
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div>
      {}
    </div>
  );
};

export default HomeApi;