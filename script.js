var version = 0;
$(document).ready(function () {
  let headingArr = [];
  let tableDataArr = [];
  let frameStyle;
  let tableStyle;
  let layoutStyle;
  let frameDuration;
  let timer;

  function fetchApi() {
    $.ajax({
      url: `https://prewashed-harmonica-walnut.ngrok-free.dev/feed.json`,
      method: "GET",
      headers: {
        "ngrok-skip-browser-warning": "true",
      },
      success: function (data) {
        if (version !== data.version) {
          console.log(data, version, data.version);

          $("#headingRow").empty();
          $("tbody").remove();
          clearTimeout(timer);

          headingArr = [...data.layout.frame[0].content.data.headers];
          tableDataArr = [...data.layout.frame[0].content.data.rows];
          frameStyle = data.layout.frame[0];
          tableStyle = data.layout.frame[0].content.settings;
          layoutStyle = data.layout;
          frameDuration = data.layout.frame[0].content.duration;
          setData();
          version = data.version;
        } else {
          console.log("same versions are here", version, data.version);
        }
      },
      error: function () {
        console.log("error");
        
      },
    });
    setTimeout(() => {
      fetchApi();
    }, 12000);
  }
  fetchApi();

  function setData() {
    setlayoutStyle();
    setFrameStyle();
    // console.log(headingArr.length);
    let heading = headingArr.map((e) => {
      return `
            <th>${e}</th>
                 `;
    });

    $("#headingRow").append(heading.join(""));

    setTableStyle();

    let available = frameStyle.h - $("th").outerHeight();
    // console.log(frameStyle.h, $("th").outerHeight())
    let page = 1;
    $("table").append(`<tbody id=${page}   ></tbody>`);

    tableDataArr.forEach((e) => {
      let rowHtml = `<tr>${e.map((el) => `<td >${el}</td>`).join("")}</tr>`;
      $(`#${page}`).append(rowHtml);

      if ($(`#${page}`).outerHeight() > available) {
        $("tr:last").remove();
        page = page + 1;
        $("table").append(`<tbody id=${page} style="display:none"></tbody>`);
        $(`#${page}`).append(rowHtml);
      }
      // console.log(page)
      setTableStyle();
      // $('tr ').css('visibility',"hidden")
    });
    // console.log('after creation',page)
    // $('th, table,tr ').css('visibility',"visible")

    if (page > 1) {
      let rotate = 1;
      function rotateFn() {
        if (rotate < page) {
          $(`#${rotate}`).hide();
          rotate = rotate + 1;
          $(`#${rotate}`).show();
        } else if (rotate == page) {
          $(`#${rotate}`).hide();
          rotate = 1;
          $(`#${rotate}`).show();
        }
        timer = setTimeout(() => {
          rotateFn();
        }, frameDuration * 1000);
      }
      setTimeout(() => {
        rotateFn();
      }, frameDuration * 1000);
    }
  }
  function hexToRgbA(hex, a) {
    var c;
    if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
      c = hex.substring(1).split("");
      if (c.length == 3) {
        c = [c[0], c[0], c[1], c[1], c[2], c[2]];
      }
      c = "0x" + c.join("");
      return (
        `rgba(` +
        [(c >> 16) & 255, (c >> 8) & 255, c & 255].join(",") +
        `,${a})`
      );
    }
    throw new Error("Bad Hex");
  }

  function setFrameStyle() {
    let backgroundColor = hexToRgbA(frameStyle.bg, frameStyle.bga);
    // console.log(backgroundColor)
    $(".frame").css({
      height: `${frameStyle.h}px`,
      width: `${frameStyle.w}px`,
      top: `${frameStyle.x}px`,
      left: `${frameStyle.y}px`,
      background: `${backgroundColor}`,
    });
  }

  function setTableStyle() {
    let headingBackColor = hexToRgbA(
      tableStyle.header.bg,
      tableStyle.header.bga,
    );
    $("th ").css({
      // "font-weight": `${tableStyle.header.fontStyle}`,
      //   "font-style":`${tableStyle.header.fontStyle}`,
      "font-family": `${tableStyle.header.fontFamily}`,
      "font-size": `${tableStyle.header.fontSize}px`,
      color: `${tableStyle.header.fontColor}`,
      "background-color": `${headingBackColor}`,
    });
    console.log(tableStyle.header.fontStyle);
    if (tableStyle.header.fontStyle == "bold") {
      $("th").css("font-weight", "bold");
    } else if (tableStyle.header.fontStyle == "italic") {
      $("th").css("font-style", "italic");
    } else if (tableStyle.header.fontStyle == "normal") {
      $("th").css("font-weight", "normal !important");
    } else {
      $("th").css({
        "font-weight": tableStyle.header.fontStyle.split(" ")[0],
        "font-style": tableStyle.header.fontStyle.split(" ")[1],
      });
    }
    // let headingFontStyle = tableStyle.header.fontStyle.split(" ");
    // if (headingFontStyle.length > 1) {
    //   $("thead tr").css({
    //     "font-weight": headingFontStyle[0],
    //     "font-style": headingFontStyle[1],
    //   });
    // }
    let dataBackColor = hexToRgbA(tableStyle.row.bg, tableStyle.row.bga);
    $("tbody tr").css({
      "font-weight": `${tableStyle.row.fontStyle}`,
      //   "font-style":`${tableStyle.row.fontStyle}`,
      "font-family": `${tableStyle.row.fontFamily}`,
      "font-size": `${tableStyle.row.fontSize}px`,
      color: `${tableStyle.row.fontColor}`,
      "background-color": `${dataBackColor}`,
    });
    // console.log(tableStyle.row.fontStyle.split(" "))
    let rowFontStyle = tableStyle.row.fontStyle.split(" ");
    if (rowFontStyle.length > 1) {
      $("tbody tr").css({
        "font-weight": rowFontStyle[0],
        "font-style": rowFontStyle[1],
      });
    }

    let evenRowBackColor = hexToRgbA(
      tableStyle.altRow.bg,
      tableStyle.altRow.bga,
    );
    $("tbody tr:odd").css({
      "font-weight": `${tableStyle.altRow.fontStyle}`,
      //   "font-style":`${tableStyle.altRow.fontStyle}`,
      "font-family": `${tableStyle.altRow.fontFamily}`,
      "font-size": `${tableStyle.altRow.fontSize}px`,
      color: `${tableStyle.altRow.fontColor}`,
      "background-color": `${evenRowBackColor}`,
    });

    let evenRowFontStyle = tableStyle.altRow.fontStyle.split(" ");
    // console.log(evenRowFontStyle)
    if (evenRowFontStyle.length > 1) {
      $("tbody tr:even").css({
        "font-weight": evenRowFontStyle[0],
        "font-style": evenRowFontStyle[1],
      });
    }
    if (tableStyle.br.isBr == true) {
      $("table,th,td").css({
        "border-width": `${tableStyle.br.size}px`,
        "border-color": `${tableStyle.br.color}`,
        "border-style": `solid`,
      });
    }
  }

  function setlayoutStyle() {
    let backgroundColor = hexToRgbA(layoutStyle.bg, layoutStyle.bga);
    $(".layout").css({
      height: `${layoutStyle.h}px`,
      width: `${layoutStyle.w}px`,
      "background-color": `${backgroundColor}`,
    });
  }
});
