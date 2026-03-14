// Hiệu ứng khi tải trang
document.addEventListener('DOMContentLoaded', () => {
    console.log("Website THPT Lê Quý Đôn sẵn sàng!");
    
    // Bạn có thể thêm các chức năng như đếm số lượt xem, 
    // hoặc xử lý popup khi nhấn vào bài tập.
});

// Ví dụ: Thông báo khi nhấn vào link tài liệu chưa có
const studyLinks = document.querySelectorAll('.btn');
studyLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.getAttribute('href') === '#') {
            e.preventDefault();
            alert("Nội dung này đang được cập nhật. Bạn vui lòng quay lại sau!");
        }
    });
});