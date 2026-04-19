document.getElementById('signup-form')?.addEventListener('submit', function(e) {
    e.preventDefault();

    // ان پٹ سے ڈیٹا حاصل کریں [cite: 37, 32]
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const role = document.getElementById('role').value;
    const password = document.getElementById('password').value;

    // صارف کا آبجیکٹ بنائیں [cite: 104]
    const userData = {
        name,
        email,
        role,
        password,
        joinedDate: new Date().toLocaleDateString()
    };

    // ڈیٹا کو LocalStorage میں محفوظ کریں 
    localStorage.setItem('currentUser', JSON.stringify(userData));

    alert('Account created successfully!');
    
    // سائن اپ کے بعد ڈیش بورڈ پر بھیج دیں [cite: 44]
    window.location.href = 'dashboard.html';
});