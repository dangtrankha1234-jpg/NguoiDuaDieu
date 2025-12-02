// Lấy phần tử Modal bằng ID của nó
var modal = document.getElementById('modalVe');

// Thêm sự kiện lắng nghe khi người dùng nhấp chuột vào bất cứ đâu trên cửa sổ trình duyệt
window.onclick = function(event) {
    // Nếu đối tượng được nhấp vào (event.target) chính là Modal (vùng nền tối)
    if (event.target == modal) {
        // Ẩn Modal đi
        modal.style.display = "none";
    }
}// ====== Code cho Slideshow tự động (thêm vào scripts.js) ======

var slideIndex = 0; // Bắt đầu từ ảnh đầu tiên
carousel(); // Gọi hàm carousel để bắt đầu slideshow

function carousel() {
    var i;
    var x = document.getElementsByClassName("mySlides"); // Lấy tất cả các ảnh có class "mySlides"

    // Ẩn tất cả các ảnh trước
    for (i = 0; i < x.length; i++) {
        x[i].style.display = "none";
    }

    // Tăng chỉ số ảnh, nếu vượt quá số lượng ảnh thì quay về 0
    slideIndex++;
    if (slideIndex > x.length) {
        slideIndex = 1;
    }

    // Hiển thị ảnh hiện tại
    x[slideIndex-1].style.display = "block";

    // Gọi lại hàm carousel sau mỗi 4 giây (4000 mili giây)
    setTimeout(carousel, 4000);
}

// Giữ lại code Modal nếu bạn vẫn muốn có nó
// var modal = document.getElementById('modalVe');
// window.onclick = function(event) {
//     if (event.target == modal) {
//         modal.style.display = "none";
//     }
// }