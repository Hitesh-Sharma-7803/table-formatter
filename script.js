$(document).ready(function () {
  let headingArr = [];
  let tableDataArr = [];
  let frameStyle;
  let tableStyle;
  let layoutStyle;
  let version=0;

  function fetchApi() {
    $.ajax({
      url: `https://achieved-audience-asset-helping.trycloudflare.com/feed.json`,
      method: "GET",
      success: function (data) {
        headingArr.push(...data.layout.frame[0].content.data.headers);
        tableDataArr.push(...data.layout.frame[0].content.data.rows);
        frameStyle=data.layout.frame[0]
        tableStyle=data.layout.frame[0].content.settings
        layoutStyle=data.layout
       
        let tempVersion=data.version
        if(version!==tempVersion){
            console.log(version,tempVersion)
            setData();
            version=tempVersion
        }else{
            console.log('same versions are here')
        }
        

      },
      error: function () {
        console.log('error');
      },
    });
    setTimeout(()=>{
        fetchApi()
    },120000)
  }
  fetchApi();

 
  function setData() {
    // console.log(headingArr.length);
    // let heading=headingArr.map((e)=>{
    //     return`
    //         <th>${e}</th>
    //              `
    // })
    // $('#headingRow').append(heading.join(""))
    // let rows=tableDataArr.map((e)=>{
    //     return `
    //             <tr>
    //                 <td>${e[0]}</td>
    //                 <td>${e[1]}</td>
    //                 <td>${e[2]}</td>
    //                 <td>${e[3]}</td>
    //                 <td>${e[4]}</td>
    //             </tr>
    // `})
    // $('#dataRow').append(rows.join(""))
    let tBodyHeight=frameStyle.h-$('th').height()
    tableDataArr.forEach((e)=>{
        if($('tbody').height()+1==tBodyHeight){
            if($('#dataRow2').length!==0){}
           else{
            $('table').append(`<tbody id="dataRow2"></tbody>`)
            
           }
        
           $('#dataRow2').append(`<tr>
            <td>${e[0]}</td>
            <td>${e[1]}</td>
            <td>${e[2]}</td>
            <td>${e[3]}</td>
            <td>${e[4]}</td>
          </tr>`)
        }
        else{
            $('#dataRow').append(`<tr>
            <td>${e[0]}</td>
            <td>${e[1]}</td>
            <td>${e[2]}</td>
            <td>${e[3]}</td>
            <td>${e[4]}</td>
          </tr>`)
          
        }
        
        console.log($('tbody').height(),tBodyHeight)
    })
     setInterval(()=>{
        $('#dataRow').css('display','none')
        $('#dataRow2').css('display','contents')
     },10000)
    console.log()
    setlayoutStyle()
    setFrameStyle()
    setTableStyle()
  }


 function setFrameStyle(){
    $('.frame').css({'height':`${frameStyle.h}px`,
                      'width':`${frameStyle.w}px`,
                      'top':`${frameStyle.x}px`,
                      'left':`${frameStyle.y}px`,
                      'background':`${frameStyle.bg}`,
                      'opacity':`${frameStyle.bga}`
                    })
 }

 function setTableStyle(){
    
    $('thead tr').css({
                'font-weight':`${tableStyle.header.fontStyle}`,
                'font-family':`${tableStyle.header.fontFamily}`,
                'font-size':`${tableStyle.header.fontSize}px`,
                'color':`${tableStyle.header.fontColor}px`,
                'background':`${tableStyle.header.bg}px`
    })
    $('tbody tr').css({
                'font-weight':`${tableStyle.row.fontStyle}`,
                'font-family':`${tableStyle.row.fontFamily}`,
                'font-size':`${tableStyle.row.fontSize}px`,
                'color':`${tableStyle.row.fontColor}px`,
                'background':`${tableStyle.row.bg}px`
    })
    $('tbody tr:even').css({
                 'font-weight':`${tableStyle.altRow.fontStyle}`,
                'font-family':`${tableStyle.altRow.fontFamily}`,
                'font-size':`${tableStyle.altRow.fontSize}px`,
                'color':`${tableStyle.altRow.fontColor}px`,
                'background':`${tableStyle.altRow.bg}px`
    })
 }
// console.log(data);

function setlayoutStyle(){
    $('.layout').css({
                'height':`${layoutStyle.h}px`,
                'width':`${layoutStyle.w}px`,
                'background':`${layoutStyle.bg}`,
                'opacity':`${layoutStyle.bga}`  
    })
}

});