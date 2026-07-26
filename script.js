function upDate(previewPic){

    console.log(previewPic.alt);
    console.log(previewPic.src);

    document.getElementById("image").innerHTML = previewPic.alt;

    document.getElementById("image").style.backgroundImage =
    "url('" + previewPic.src + "')";
}

function unDo(){

    document.getElementById("image").style.backgroundImage = "url('')";

    document.getElementById("image").innerHTML =
    "Di chuột qua một hình ảnh bên dưới để hiển thị tại đây.";
}