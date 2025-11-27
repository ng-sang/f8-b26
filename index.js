document.addEventListener('DOMContentLoaded', () => {
    const list = document.querySelector('ul');
    
    // Lấy các phần tử Modal
    const renameModal = document.getElementById('rename-modal');
    const renameInput = document.getElementById('rename-input');
    const saveRenameButton = document.getElementById('save-rename');

    //Tạo menu ngữ cảnh 
    const contextMenu = document.createElement('div');
    contextMenu.id = 'custom-context-menu';
    contextMenu.style.position = 'absolute';
    contextMenu.style.background = 'white';
    contextMenu.style.border = '1px solid #ccc';
    contextMenu.style.padding = '5px 0';
    contextMenu.style.boxShadow = '2px 2px 5px rgba(0,0,0,0.2)';
    contextMenu.style.zIndex = '1000';
    contextMenu.style.display = 'none';

    contextMenu.innerHTML = `
        <div style="padding: 5px 10px; cursor: pointer;" data-action="rename">Đổi tên</div>
        <div style="padding: 5px 10px; cursor: pointer; color: red;" data-action="delete">Xóa</div>
    `;
    document.body.appendChild(contextMenu);

    let selectedItem = null; // Biến lưu trữ item LI đang được chọn/tác động
    let originalText = ''; 

    // Hàm ẩn menu
    const hideContextMenu = () => {
        contextMenu.style.display = 'none';
        if (selectedItem) {
            selectedItem.classList.remove('selected');
        }
    };
    
    // Hàm ẩn modal
    const hideModal = () => {
        renameModal.style.display = 'none';
        // Reset lại trạng thái item sau khi modal đóng
        if (selectedItem) {
            selectedItem.classList.remove('selected');
            selectedItem = null;
        }
    };

    //  click chuột phải 
    list.addEventListener('contextmenu', (event) => {
        const target = event.target.closest('li');

        // Kiểm tra Chỉ hiện menu nếu target là LI và không chứa class 'up' hoặc 'down'
        if (target && !event.target.classList.contains('up') && !event.target.classList.contains('down')) {
            event.preventDefault(); 
            
            // Kiểm tra menu có thì xóa
            if (selectedItem) {
                selectedItem.classList.remove('selected');
            }
            
            selectedItem = target;
            selectedItem.classList.add('selected');

            contextMenu.style.left = `${event.clientX}px`;
            contextMenu.style.top = `${event.clientY}px`;
            contextMenu.style.display = 'block';

        } else {
            // Nếu click vào Up/Down, hoặc ngoài LI, thì ẩn menu và ngăn chặn mặc định.
            hideContextMenu();
            if (target) {
                event.preventDefault(); // Ngăn Up/Down nếu click vào đó
            }
        }
    });

    //  click chuột trái (click)
    document.addEventListener('click', (event) => {
        if (!contextMenu.contains(event.target)) {
            hideContextMenu();
        }
    });

    //  menu ngữ cảnh
    contextMenu.addEventListener('click', (event) => {
        const action = event.target.getAttribute('data-action');

        if (selectedItem && action) {
            // Lấy nội dung văn bản. childNodes[0] là node text của LI
            originalText = selectedItem.childNodes[0].textContent.trim();
            
            if (action === 'rename') {
                hideContextMenu();
                
                // Hiển thị modal và điền dữ liệu
                renameInput.value = originalText;
                renameModal.style.display = 'flex'; 

                setTimeout(() => {
                    renameInput.focus();
                }, 10);
                //xóa item
            } else if (action === 'delete') {
                
                    selectedItem.remove();
                    selectedItem = null; 
                
                hideContextMenu();
            }
        }
    });

    // Thêm nhấn phím ESC
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            if (renameModal.style.display === 'flex') {
                hideModal();
            } else {
                hideContextMenu();
            }
        }
    });

    // sự kiện lưu trong Modal
    saveRenameButton.addEventListener('click', () => {
        if (selectedItem) {
            const newName = renameInput.value.trim();

            if (newName !== '') {
                // Thay thế văn bản cũ 
                selectedItem.childNodes[0].textContent = newName.replaceAll("<","*").replaceAll(">","*").replaceAll("@","*") ; //replaceAll ngăn chặn tấn công 
            }
        }
        hideModal();
    });
    
    // click ngoài Modal để đóng 
    renameModal.addEventListener('click', (event) => {
        if (event.target === renameModal) {
            hideModal();
        }
    });
    
    // ngăn chặn  Up/Down
    
    const upDownSpans = list.querySelectorAll('.up, .down');
    upDownSpans.forEach(span => {
        span.addEventListener('contextmenu', (e) => {
            e.preventDefault();
        });
    });
});