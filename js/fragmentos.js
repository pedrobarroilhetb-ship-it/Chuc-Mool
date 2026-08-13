/* =====================================================================
   CHAC MOOL — MUNDIAL LITERARIO
   fragmentos.js · guarda en el navegador el fragmento exacto del cuento
   que ustedes peguen, para no tener que editar el código antes de exponer.
   (Si el navegador bloquea localStorage —por ejemplo abriendo el archivo
   en modo restringido— igual funciona todo, solo que no queda guardado.)
   ===================================================================== */

const Fragmentos = (() => {
  const PREFIJO = "chacmool.fragmento.";

  function disponible() {
    try {
      const k = "__test__";
      localStorage.setItem(k, "1");
      localStorage.removeItem(k);
      return true;
    } catch (e) {
      return false;
    }
  }

  const ok = disponible();
  const memoria = {};

  return {
    leer(id) {
      if (!ok) return memoria[id] || "";
      return localStorage.getItem(PREFIJO + id) || "";
    },
    guardar(id, texto) {
      if (!ok) { memoria[id] = texto; return; }
      if (texto) localStorage.setItem(PREFIJO + id, texto);
      else localStorage.removeItem(PREFIJO + id);
    }
  };
})();
