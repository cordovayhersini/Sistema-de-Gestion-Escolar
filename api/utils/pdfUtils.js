async function generarPDFDesdeTabla(
  idTabla,
  tituloPDF = "Listado General",
  nombreArchivo = "reporte.pdf",
  filtros = {},
  totalRegistros = 0,
  inscritos = 0,
  noInscritos = 0,
  filasManual = null   //  ⭐ ← AÑADIDO
)

{
  try {
    // ===================== CARGA =====================
    Swal.fire({
      title: "Generando Reporte...",
      html: `
        <div class="d-flex flex-column align-items-center">
          <div class="spinner-border text-primary mb-3" role="status" style="width: 3rem; height: 3rem;"></div>
          <p class="text-muted mb-0">Por favor espere unos segundos...</p>
        </div>
      `,
      allowOutsideClick: false,
      showConfirmButton: false,
      background: "#f8f9fa",
      didOpen: () => Swal.showLoading(),
    });

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

    const logoUrl = "api/res/logo1.png";
    let logoBase64 = "";
    try {
      logoBase64 = await urlToBase64(logoUrl);
    } catch {
      console.warn("No se pudo cargar el logo.");
    }

    const fecha = new Date();
    const fechaTexto = fecha.toLocaleDateString("es-BO", { year: "numeric", month: "long", day: "numeric" });
    const horaTexto = fecha.toLocaleTimeString("es-BO", { hour: "2-digit", minute: "2-digit" });

    const pageW = doc.internal.pageSize.width;
    const pageH = doc.internal.pageSize.height;

    // ===================== MARCA DE AGUA =====================
    if (logoBase64) {
      doc.setGState(new doc.GState({ opacity: 0.05 }));
      doc.addImage(logoBase64, "PNG", pageW / 2 - 55, pageH / 2 - 55, 110, 110);
      doc.setGState(new doc.GState({ opacity: 1 }));
    }

    // ===================== ENCABEZADO =====================
    if (logoBase64) doc.addImage(logoBase64, "PNG", 16, 12, 25, 25);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(0, 51, 153);
    doc.text("UNIDAD EDUCATIVA", pageW / 2, 18, { align: "center" });

    doc.setFontSize(20);
    doc.setTextColor(0, 102, 204);
    doc.text("WALTER ALPIRE DURÁN", pageW / 2, 26, { align: "center" });

    doc.setDrawColor(0, 102, 204);
    doc.setLineWidth(0.6);
    doc.line(25, 40, pageW - 25, 40);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(12);
    doc.setTextColor(60);
    doc.text(tituloPDF, pageW / 2, 48, { align: "center" });

    doc.setFontSize(10);
    doc.text(`Emitido el ${fechaTexto} a horas ${horaTexto}`, pageW / 2, 54, { align: "center" });

    // ===================== FILTROS Y RESUMEN =====================
    let posY = 64;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Filtros aplicados:", 16, posY);
    posY += 6;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    if (Object.keys(filtros).length === 0) {
      doc.text("• Todos los registros", 22, posY);
      posY += 6;
    } else {
      Object.entries(filtros).forEach(([k, v]) => {
        if (k.toLowerCase() === "curso" && (v === "0" || v === 0 || v === "")) {
          doc.text("• Curso: Todos", 22, posY);
        } else {
          doc.text(`• ${k}: ${v}`, 22, posY);
        }
        posY += 5;
      });
    }

    let resumenY = 64;
    let xRight = doc.internal.pageSize.width - 80;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Resumen:", xRight, resumenY);
    resumenY += 6;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`• Total de registros: ${totalRegistros}`, xRight, resumenY);
    resumenY += 5;
    doc.text(`• Inscritos: ${inscritos}`, xRight, resumenY);
    resumenY += 5;
    doc.text(`• No inscritos: ${noInscritos}`, xRight, resumenY);
    resumenY += 5;

    // ===================== TABLA =====================
   let columnas = [];
let filas = [];

// ===================== MODO 1 → LEER DEL DOM =====================
if (!filasManual) {
  const tablaHTML = document.getElementById(idTabla);
  if (!tablaHTML) {
    Swal.close();
    Swal.fire("Error", `No se encontró la tabla con ID '${idTabla}'`, "error");
    return;
  }

  const thead = tablaHTML.closest("table")?.querySelector("thead");

  columnas = thead
    ? Array.from(thead.querySelectorAll("th")).map(th => th.innerText.trim())
    : ["Col1", "Col2", "Col3"];

  filas = Array.from(tablaHTML.querySelectorAll("tr")).map(tr =>
    Array.from(tr.querySelectorAll("td")).map(td => td.innerText.trim())
  );
}

// ===================== MODO 2 → USAR LISTA MANUAL =====================
else {
  columnas = ["Estudiante", "CI", "Curso", "Gestión", "Fecha", "Estado"];

  filas = filasManual.map(item => [
    item.Estudiante,
    item.CI,
    item.Curso,
    item.Gestion,
    item.Fecha,
    item.Estado,
  ]);
}


    doc.autoTable({
      head: [columnas],
      body: filas,
      startY: posY + 2,
      theme: "grid",
      styles: { fontSize: 9, halign: "center", valign: "middle", cellPadding: 3 },
      headStyles: { fillColor: [25, 135, 84], textColor: [255, 255, 255], fontStyle: "bold" },
      alternateRowStyles: { fillColor: [240, 255, 240] },
      didDrawPage: function () {
        if (logoBase64) {
          doc.setGState(new doc.GState({ opacity: 0.08 }));
          doc.addImage(logoBase64, "PNG", pageW / 2 - 40, pageH / 2 - 40, 80, 80);
          doc.setGState(new doc.GState({ opacity: 1 }));
        }
        doc.setFontSize(9);
        doc.text(`Página ${doc.internal.getNumberOfPages()}`, pageW - 10, pageH - 10, { align: "right" });
      },
    });

    // ===================== FIRMA =====================
    let y = doc.lastAutoTable.finalY + 50;
    if (y > pageH - 50) doc.addPage();
    doc.setDrawColor(100);
    doc.line(pageW / 2 - 30, y, pageW / 2 + 30, y);
    y += 6;
    doc.setFont("helvetica", "italic");
    doc.setFontSize(11);
    doc.text("Firma del Responsable", pageW / 2, y, { align: "center" });

    doc.setDrawColor(0, 102, 204);
    doc.setLineWidth(0.8);
    doc.line(0, pageH - 15, pageW, pageH - 15);
    doc.setFontSize(9);
    doc.setTextColor(90);
    doc.text("© Unidad Educativa Walter Alpire Durán — La Paz, Bolivia", pageW / 2, pageH - 8, { align: "center" });

    // ===================== QR =====================
    try {
      const textoQR = `Reporte: ${tituloPDF} — Generado el ${fechaTexto} (${horaTexto})`;
      const qrURL = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(textoQR)}`;
      const qrBase64 = await urlToBase64(qrURL);
      doc.addImage(qrBase64, "PNG", pageW - 38, pageH - 48, 25, 25);
    } catch {
      console.warn("No se pudo generar QR.");
    }

    // ===================== MOSTRAR PDF =====================
    let pdfBlob;
    try {
      pdfBlob = doc.output("blob");
    } catch {
      const arrayBuffer = doc.output("arraybuffer");
      pdfBlob = new Blob([arrayBuffer], { type: "application/pdf" });
    }

    const pdfBlobUrl = URL.createObjectURL(pdfBlob);

    const esMovil = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    Swal.close();

    if (esMovil) {
      // 📱 Modo móvil → abrir visor del sistema directamente
      const nuevaVentana = window.open(pdfBlobUrl, "_blank");
      if (!nuevaVentana) {
        // Si no se abre, mostrar alternativa con descarga
        Swal.fire({
          title: "📄 Reporte listo",
          text: "Tu navegador bloqueó la vista directa. Puedes descargarlo.",
          icon: "info",
          showCancelButton: true,
          confirmButtonText: "⬇ Descargar PDF",
          cancelButtonText: "❌ Cerrar",
        }).then((r) => {
          if (r.isConfirmed) {
            const enlace = document.createElement("a");
            enlace.href = pdfBlobUrl;
            enlace.download = nombreArchivo;
            document.body.appendChild(enlace);
            enlace.click();
            document.body.removeChild(enlace);
          }
        });
      }
    } else {
      // 💻 PC → vista previa en SweetAlert
      Swal.fire({
        title: `📘 ${tituloPDF}`,
        html: `
          <iframe src="${pdfBlobUrl}" width="100%" height="420px" style="border:none; border-radius:8px;"></iframe>
          <p class="mt-2 text-muted">Generado el ${fechaTexto} — ${horaTexto}</p>
        `,
        width: 750,
        showCancelButton: true,
        showDenyButton: true,
        confirmButtonText: "📄 Abrir en nueva pestaña",
        denyButtonText: "⬇ Descargar PDF",
        cancelButtonText: "❌ Cerrar",
        confirmButtonColor: "#0d6efd",
        denyButtonColor: "#198754",
        cancelButtonColor: "#dc3545",
        background: "#f8f9fa",
      }).then((result) => {
        if (result.isConfirmed) {
          window.open(pdfBlobUrl, "_blank");
        } else if (result.isDenied) {
          doc.save(nombreArchivo);
        }
      });
    }

  } catch (e) {
    Swal.close();
    console.error("Error PDF:", e);
    Swal.fire("Error", "No se pudo generar el PDF", "error");
  }
}



// ✅ Convertir imagen en Base64 (método más seguro)
async function urlToBase64(url) {
  try {
    const response = await fetch(url, { mode: "cors" });
    if (!response.ok) throw new Error("No se pudo obtener la imagen");

    const blob = await response.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (err) {
    console.warn("Error al convertir a Base64:", err);
    return ""; // Devolver vacío para que el PDF siga generando sin fallar
  }
}

// ==========================
// 📄 Función para generar PDF desde datos (no HTML)
// ==========================
async function generarPDFDesdeDatos(columnas, filas, tituloPDF = "Reporte", nombreArchivo = "reporte.pdf") {
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

    const fecha = new Date().toLocaleDateString("es-BO");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text(tituloPDF, 105, 20, { align: "center" });

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Fecha de generación: ${fecha}`, 105, 27, { align: "center" });

    doc.autoTable({
      head: [columnas],
      body: filas,
      startY: 35,
      theme: "grid",
      styles: { fontSize: 9, halign: "center" },
      headStyles: { fillColor: [25, 135, 84] } // verde Bootstrap
    });
    const pdfData = doc.output("datauristring");

Swal.fire({
  title: `${tituloPDF}`,
  html: `
    <iframe src="${pdfData}" width="100%" height="400px" style="border:none;"></iframe>
    <p class="mt-2 text-muted">Fecha de generación: ${fecha}</p>
  `,
  width: 700,
  showCancelButton: true,
  showDenyButton: true,
  confirmButtonText: "📄 Abrir en nueva pestaña",
  denyButtonText: "⬇️ Descargar PDF",
  cancelButtonText: "❌ Cerrar",
  confirmButtonColor: "#0d6efd",
  denyButtonColor: "#198754",
  cancelButtonColor: "#dc3545",
  background: "#f8f9fa",
}).then((result) => {
  if (result.isConfirmed) {
    doc.output("dataurlnewwindow");
  } else if (result.isDenied) {
    doc.save(nombreArchivo);
  }
});


    // 🔹 Abrir en nueva pestaña en vez de descargar
    doc.output("dataurlnewwindow");
  } catch (error) {
    console.error("Error generando PDF:", error);
    Swal.fire("Error", "No se pudo generar el PDF", "error");
  }
}


// ==========================================================
//   FUNCIÓN PARA GENERAR PDF DE ASISTENCIAS (DISEÑO NUEVO)
// ==========================================================
async function generarPDFAssistencias(
  tituloPDF = "Reporte de Asistencias",
  nombreArchivo = "asistencias.pdf",
  filtros = {},
  columnasDias = [],
  columnasFechas = [],
  filasAsistencia = []
) {

  try {
    Swal.fire({
      title: "Generando Reporte...",
      html: `
        <div class="d-flex flex-column align-items-center">
          <div class="spinner-border text-primary mb-3" role="status" style="width: 3rem; height: 3rem;"></div>
          <p class="text-muted mb-0">Por favor espere unos segundos...</p>
        </div>
      `,
      allowOutsideClick: false,
      showConfirmButton: false,
      background: "#f8f9fa",
      didOpen: () => Swal.showLoading(),
    });

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });

    const logoUrl = "api/res/logo1.png";
    let logoBase64 = "";
    try { logoBase64 = await urlToBase64(logoUrl); } catch {}

    const fecha = new Date();
    const fechaTexto = fecha.toLocaleDateString("es-BO", { year: "numeric", month: "long", day: "numeric" });
    const horaTexto = fecha.toLocaleTimeString("es-BO", { hour: "2-digit", minute: "2-digit" });

    const pageW = doc.internal.pageSize.width;
    const pageH = doc.internal.pageSize.height;

    // Marca de agua
    if (logoBase64) {
      doc.setGState(new doc.GState({ opacity: 0.05 }));
      doc.addImage(logoBase64, "PNG", pageW / 2 - 60, pageH / 2 - 60, 120, 120);
      doc.setGState(new doc.GState({ opacity: 1 }));
    }

    // ENCABEZADO
    if (logoBase64) doc.addImage(logoBase64, "PNG", 16, 10, 25, 25);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(0, 51, 153);
    doc.text("UNIDAD EDUCATIVA", pageW / 2, 18, { align: "center" });

    doc.setFontSize(22);
    doc.setTextColor(0, 102, 204);
    doc.text("WALTER ALPIRE DURÁN", pageW / 2, 26, { align: "center" });

    doc.setDrawColor(0, 102, 204);
    doc.setLineWidth(0.6);
    doc.line(25, 38, pageW - 25, 38);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(14);
    doc.setTextColor(60);
    doc.text(tituloPDF, pageW / 2, 46, { align: "center" });

    doc.setFontSize(10);
    doc.text(`Emitido el ${fechaTexto} a horas ${horaTexto}`, pageW / 2, 52, { align: "center" });

    // FILTROS
    let posY = 62;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Filtros aplicados:", 16, posY);
    posY += 6;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);

    if (Object.keys(filtros).length === 0) {
      doc.text("• Todos los registros", 22, posY);
      posY += 6;
    } else {
      Object.entries(filtros).forEach(([k, v]) => {
        doc.text(`• ${k}: ${v}`, 22, posY);
        posY += 5;
      });
    }




    // ======================================================
    //         🔥 TABLA DE ASISTENCIA — DISEÑO NUEVO
    // ======================================================
    const headTable = [
      ["", "", "", "", ...columnasDias],
      ["Apellido", "Nombre", "Curso", "CI", ...columnasFechas]
    ];

    const cuerpoTabla = filasAsistencia.map(est => [
      est.Apellido,
      est.Nombre,
      est.Curso,
      est.CI,
      ...est.Asistencias
    ]);

// ======================================================
// 🔥 TABLA CON PAGINACIÓN (7 días por página si Semana = "Todas")
// ======================================================

// Si el usuario seleccionó "Todas", dividimos los días en grupos de 7
let gruposDias = [];
let gruposFechas = [];

if (filtros.Semana === "Todas") {
  for (let i = 0; i < columnasDias.length; i += 7) {
    gruposDias.push(columnasDias.slice(i, i + 7));
    gruposFechas.push(columnasFechas.slice(i, i + 7));
  }
} else {
  // Si NO es "Todas", se usa todo en una sola página
  gruposDias.push(columnasDias);
  gruposFechas.push(columnasFechas);
}

// Renderizar una tabla por cada grupo de 7 días
let posYTabla = posY + 4;

gruposDias.forEach((diasActuales, index) => {

  // Nueva página excepto en la primera
  if (index > 0) {
    doc.addPage();
    posYTabla = 60;

    // Repetir encabezado de la unidad educativa
    if (logoBase64) doc.addImage(logoBase64, "PNG", 16, 10, 25, 25);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(0, 51, 153);
    doc.text("UNIDAD EDUCATIVA", pageW / 2, 18, { align: "center" });

    doc.setFontSize(22);
    doc.setTextColor(0, 102, 204);
    doc.text("WALTER ALPIRE DURÁN", pageW / 2, 26, { align: "center" });

    doc.setDrawColor(0, 102, 204);
    doc.setLineWidth(0.6);
    doc.line(25, 38, pageW - 25, 38);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(14);
    doc.setTextColor(60);
    doc.text(`${tituloPDF} — Página ${index + 1}`, pageW / 2, 46, { align: "center" });
  }

  // HEAD dinámico con 7 días
  const headTable = [
    ["", "", "", "", ...diasActuales],
    ["Apellido", "Nombre", "Curso", "CI", ...gruposFechas[index]]
  ];

  // BODY ajustado
  const cuerpoTabla = filasAsistencia.map(est => [
    est.Apellido,
    est.Nombre,
    est.Curso,
    est.CI,
    ...est.Asistencias.slice(index * 7, index * 7 + 7)
  ]);

  doc.autoTable({
    startY: posYTabla,
    head: headTable,
    body: cuerpoTabla,
    theme: "grid",

    styles: {
      fontSize: 9,
      halign: "center",
      valign: "middle",
      cellPadding: 2
    },

    headStyles: {
      fillColor: [25, 135, 84],
      textColor: [255, 255, 255],
      fontStyle: "bold",
    },

    alternateRowStyles: {
      fillColor: [240, 255, 240],
    },

    columnStyles: {
      0: { cellWidth: 28 },
      1: { cellWidth: 28 },
      2: { cellWidth: 15 },
      3: { cellWidth: 20 }
    },

    didParseCell: function (data) {
      if (
        data.section === 'head' &&
        data.row.index === 0 &&
        data.column.index < 4
      ) {
        data.cell.styles.fillColor = false;
        return;
      }

      if (data.section === "body" && data.column.index >= 4) {
        const valor = data.cell.text[0]?.trim();
        switch (valor) {
          case "F": case "Ausente":
            data.cell.styles.fillColor = [255, 230, 230];
            data.cell.styles.textColor = [200, 0, 0];
            data.cell.styles.fontStyle = "bold";
            break;

          case "P": case "Presente":
            data.cell.styles.fillColor = [242, 249, 242];
            data.cell.styles.textColor = [25, 135, 84];
            data.cell.styles.fontStyle = "bold";
            break;

          case "L":
            data.cell.styles.fillColor = [231, 241, 255];
            data.cell.styles.textColor = [13, 110, 253];
            data.cell.styles.fontStyle = "bold";
            break;

          case "A":
          case "Atraso":
            data.cell.styles.fillColor = [255, 249, 230];
            data.cell.styles.textColor = [253, 126, 20];
            data.cell.styles.fontStyle = "bold";
            break;

          default:
            data.cell.styles.fillColor = false;
            data.cell.styles.textColor = [0,0,0];
            data.cell.styles.fontStyle = "normal";
        }
      }
    },

    didDrawPage: function () {
      if (logoBase64) {
        doc.setGState(new doc.GState({ opacity: 0.05 }));
        doc.addImage(logoBase64, "PNG", pageW / 2 - 40, pageH / 2 - 40, 80, 80);
        doc.setGState(new doc.GState({ opacity: 1 }));
      }
      doc.setFontSize(9);
      doc.text(`Página ${doc.internal.getNumberOfPages()}`, pageW - 10, pageH - 10, { align: "right" });
    }
  });

});

    // ======================================================
//        CONTADOR DE P, F, L, A
// ======================================================
// ======================================================
//        CONTADOR DE P, F, A, L — NUEVO FORMATO
// ======================================================
let conteo = { P: 0, F: 0, A: 0, L: 0 };

filasAsistencia.forEach(est => {
  est.Asistencias.forEach(v => {
    const val = v.trim();
    if (val === "P" || val === "Presente") conteo.P++;
    else if (val === "F" || val === "Ausente") conteo.F++;
    else if (val === "A" || val === "Atraso") conteo.A++;
    else if (val === "L" || val === "Licencia") conteo.L++;
  });
});

// Posición después de tabla
let finalY = doc.lastAutoTable.finalY + 12;

doc.setFont("helvetica", "bold");
doc.setFontSize(13);
doc.text("Resumen de asistencias", 16, finalY);
finalY += 8;

// Líneas con iconos
doc.setFont("helvetica", "normal");
doc.setFontSize(12);

doc.text(`Presentes: ${conteo.P}`, 22, finalY);
finalY += 6;

doc.text(`Faltas: ${conteo.F}`, 22, finalY);
finalY += 6;

doc.text(` Atrasos: ${conteo.A}`, 22, finalY);
finalY += 6;

doc.text(` Licencias: ${conteo.L}`, 22, finalY);

    // ================= QR =================
    try {
      const textoQR = `Reporte: ${tituloPDF} — Generado el ${fechaTexto} (${horaTexto})`;
      const qrURL = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(textoQR)}`;
      const qrBase64 = await urlToBase64(qrURL);
      doc.addImage(qrBase64, "PNG", pageW - 38, pageH - 48, 25, 25);
    } catch {}

    // MOSTRAR PDF
    const pdfBlob = doc.output("blob");
    const pdfBlobUrl = URL.createObjectURL(pdfBlob);

    Swal.close();

    Swal.fire({
      title: `📘 ${tituloPDF}`,
      html: `
        <iframe src="${pdfBlobUrl}" width="100%" height="420px" style="border:none; border-radius:8px;"></iframe>
        <p class="mt-2 text-muted">Generado el ${fechaTexto} — ${horaTexto}</p>
      `,
      width: 750,
      showCancelButton: true,
      showDenyButton: true,
      confirmButtonText: "📄 Abrir en nueva pestaña",
      denyButtonText: "⬇ Descargar PDF",
      cancelButtonText: "❌ Cerrar",
      confirmButtonColor: "#0d6efd",
      denyButtonColor: "#198754",
      cancelButtonColor: "#dc3545",
      background: "#f8f9fa",
    }).then((r) => {
      if (r.isConfirmed) window.open(pdfBlobUrl, "_blank");
      else if (r.isDenied) doc.save(nombreArchivo);
    });

  } catch (e) {
    Swal.close();
    console.error(e);
    Swal.fire("Error", "No se pudo generar el PDF", "error");
  }
}















async function generarPDFDesdeTablaGeneral(
  idTabla,
  tituloPDF = "Listado General",
  nombreArchivo = "reporte.pdf",
  filtros = {},
  totalRegistros = 0,

  filasManual = null   //  ⭐ ← AÑADIDO
)

{
  try {
    // ===================== CARGA =====================
    Swal.fire({
      title: "Generando Reporte...",
      html: `
        <div class="d-flex flex-column align-items-center">
          <div class="spinner-border text-primary mb-3" role="status" style="width: 3rem; height: 3rem;"></div>
          <p class="text-muted mb-0">Por favor espere unos segundos...</p>
        </div>
      `,
      allowOutsideClick: false,
      showConfirmButton: false,
      background: "#f8f9fa",
      didOpen: () => Swal.showLoading(),
    });

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

    const logoUrl = "api/res/logo1.png";
    let logoBase64 = "";
    try {
      logoBase64 = await urlToBase64(logoUrl);
    } catch {
      console.warn("No se pudo cargar el logo.");
    }

    const fecha = new Date();
    const fechaTexto = fecha.toLocaleDateString("es-BO", { year: "numeric", month: "long", day: "numeric" });
    const horaTexto = fecha.toLocaleTimeString("es-BO", { hour: "2-digit", minute: "2-digit" });

    const pageW = doc.internal.pageSize.width;
    const pageH = doc.internal.pageSize.height;

    // ===================== MARCA DE AGUA =====================
    if (logoBase64) {
      doc.setGState(new doc.GState({ opacity: 0.05 }));
      doc.addImage(logoBase64, "PNG", pageW / 2 - 55, pageH / 2 - 55, 110, 110);
      doc.setGState(new doc.GState({ opacity: 1 }));
    }

    // ===================== ENCABEZADO =====================
    if (logoBase64) doc.addImage(logoBase64, "PNG", 16, 12, 25, 25);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(0, 51, 153);
    doc.text("UNIDAD EDUCATIVA", pageW / 2, 18, { align: "center" });

    doc.setFontSize(20);
    doc.setTextColor(0, 102, 204);
    doc.text("WALTER ALPIRE DURÁN", pageW / 2, 26, { align: "center" });

    doc.setDrawColor(0, 102, 204);
    doc.setLineWidth(0.6);
    doc.line(25, 40, pageW - 25, 40);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(12);
    doc.setTextColor(60);
    doc.text(tituloPDF, pageW / 2, 48, { align: "center" });

    doc.setFontSize(10);
    doc.text(`Emitido el ${fechaTexto} a horas ${horaTexto}`, pageW / 2, 54, { align: "center" });

    // ===================== FILTROS Y RESUMEN =====================
    let posY = 64;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Filtros aplicados:", 16, posY);
    posY += 6;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    if (Object.keys(filtros).length === 0) {
      doc.text("• Todos los registros", 22, posY);
      posY += 6;
    } else {
      Object.entries(filtros).forEach(([k, v]) => {
        if (k.toLowerCase() === "curso" && (v === "0" || v === 0 || v === "")) {
          doc.text("• Curso: Todos", 22, posY);
        } else {
          doc.text(`• ${k}: ${v}`, 22, posY);
        }
        posY += 5;
      });
    }

    let resumenY = 64;
    let xRight = doc.internal.pageSize.width - 80;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Resumen:", xRight, resumenY);
    resumenY += 6;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`• Total de registros: ${totalRegistros}`, xRight, resumenY);
    resumenY += 5;


    // ===================== TABLA =====================
   let columnas = [];
let filas = [];

// ===================== MODO 1 → LEER DEL DOM =====================
if (!filasManual) {
  const tablaHTML = document.getElementById(idTabla);
  if (!tablaHTML) {
    Swal.close();
    Swal.fire("Error", `No se encontró la tabla con ID '${idTabla}'`, "error");
    return;
  }

  const thead = tablaHTML.closest("table")?.querySelector("thead");

  columnas = thead
    ? Array.from(thead.querySelectorAll("th")).map(th => th.innerText.trim())
    : ["Col1", "Col2", "Col3"];

  filas = Array.from(tablaHTML.querySelectorAll("tr")).map(tr =>
    Array.from(tr.querySelectorAll("td")).map(td => td.innerText.trim())
  );
}

// ===================== MODO 2 → USAR LISTA MANUAL =====================
else {

  columnas = [
    "Nombre",
    "Apellido",
    "CI",
    "Celular",
    "Celular Familiar",
    "Dirección",
    "Fecha Nacimiento",
    "Fecha Registro",
    "Género"
  ];

  filas = filasManual.map(est => [
    est.Estudiante || est.Nombre || "",
    est.Apellido || "",
    est.CI || "",
    est.Celular || "",
    est.Celfam || "",
    est.Direccion || "",
    est.FechaNacimiento || est.Fech_Nac || "",
    est.FechaRegistro || est.Fech_Reg || "",
    est.Genero || ""
  ]);
}


doc.autoTable({
  head: [columnas],
  body: filas,
  startY: posY + 2,
  theme: "grid",

  // 🔥 AQUI ESTÁ LA CLAVE
  margin: { left: 8, right: 8 },  // antes era ~15

  tableWidth: "auto", // o puedes usar 'wrap'
  
  styles: { 
    fontSize: 9, 
    halign: "center", 
    valign: "middle", 
    cellPadding: 3 
  },

  headStyles: { 
    fillColor: [25, 135, 84], 
    textColor: [255, 255, 255], 
    fontStyle: "bold" 
  },

  alternateRowStyles: { fillColor: [240, 255, 240] },

  didDrawPage: function () {
    if (logoBase64) {
      doc.setGState(new doc.GState({ opacity: 0.08 }));
      doc.addImage(logoBase64, "PNG", pageW / 2 - 40, pageH / 2 - 40, 80, 80);
      doc.setGState(new doc.GState({ opacity: 1 }));
    }
    doc.setFontSize(9);
    doc.text(`Página ${doc.internal.getNumberOfPages()}`, pageW - 10, pageH - 10, { align: "right" });
  },
});

    // ===================== FIRMA =====================
    let y = doc.lastAutoTable.finalY + 50;
    if (y > pageH - 50) doc.addPage();
    doc.setDrawColor(100);
    doc.line(pageW / 2 - 30, y, pageW / 2 + 30, y);
    y += 6;
    doc.setFont("helvetica", "italic");
    doc.setFontSize(11);
    doc.text("Firma del Responsable", pageW / 2, y, { align: "center" });

    doc.setDrawColor(0, 102, 204);
    doc.setLineWidth(0.8);
    doc.line(0, pageH - 15, pageW, pageH - 15);
    doc.setFontSize(9);
    doc.setTextColor(90);
    doc.text("© Unidad Educativa Walter Alpire Durán — La Paz, Bolivia", pageW / 2, pageH - 8, { align: "center" });

    // ===================== QR =====================
    try {
      const textoQR = `Reporte: ${tituloPDF} — Generado el ${fechaTexto} (${horaTexto})`;
      const qrURL = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(textoQR)}`;
      const qrBase64 = await urlToBase64(qrURL);
      doc.addImage(qrBase64, "PNG", pageW - 38, pageH - 48, 25, 25);
    } catch {
      console.warn("No se pudo generar QR.");
    }

    // ===================== MOSTRAR PDF =====================
    let pdfBlob;
    try {
      pdfBlob = doc.output("blob");
    } catch {
      const arrayBuffer = doc.output("arraybuffer");
      pdfBlob = new Blob([arrayBuffer], { type: "application/pdf" });
    }

    const pdfBlobUrl = URL.createObjectURL(pdfBlob);

    const esMovil = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    Swal.close();

    if (esMovil) {
      // 📱 Modo móvil → abrir visor del sistema directamente
      const nuevaVentana = window.open(pdfBlobUrl, "_blank");
      if (!nuevaVentana) {
        // Si no se abre, mostrar alternativa con descarga
        Swal.fire({
          title: "📄 Reporte listo",
          text: "Tu navegador bloqueó la vista directa. Puedes descargarlo.",
          icon: "info",
          showCancelButton: true,
          confirmButtonText: "⬇ Descargar PDF",
          cancelButtonText: "❌ Cerrar",
        }).then((r) => {
          if (r.isConfirmed) {
            const enlace = document.createElement("a");
            enlace.href = pdfBlobUrl;
            enlace.download = nombreArchivo;
            document.body.appendChild(enlace);
            enlace.click();
            document.body.removeChild(enlace);
          }
        });
      }
    } else {
      // 💻 PC → vista previa en SweetAlert
      Swal.fire({
        title: `📘 ${tituloPDF}`,
        html: `
          <iframe src="${pdfBlobUrl}" width="100%" height="420px" style="border:none; border-radius:8px;"></iframe>
          <p class="mt-2 text-muted">Generado el ${fechaTexto} — ${horaTexto}</p>
        `,
        width: 750,
        showCancelButton: true,
        showDenyButton: true,
        confirmButtonText: "📄 Abrir en nueva pestaña",
        denyButtonText: "⬇ Descargar PDF",
        cancelButtonText: "❌ Cerrar",
        confirmButtonColor: "#0d6efd",
        denyButtonColor: "#198754",
        cancelButtonColor: "#dc3545",
        background: "#f8f9fa",
      }).then((result) => {
        if (result.isConfirmed) {
          window.open(pdfBlobUrl, "_blank");
        } else if (result.isDenied) {
          doc.save(nombreArchivo);
        }
      });
    }

  } catch (e) {
    Swal.close();
    console.error("Error PDF:", e);
    Swal.fire("Error", "No se pudo generar el PDF", "error");
  }
}

