<?php
$servername = "localhost";
$username = "root"; 
$password = "";     
$dbname = "parskhazar"; // نام دیتابیس جدید شما

// ایجاد اتصال
$conn = new mysqli($servername, $username, $password, $dbname);

// بررسی صحت اتصال
if ($conn->connect_error) {
    die("connection_failed");
}

// تنظیم یونیکد فارسی
$conn->set_charset("utf8mb4");

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // دریافت اطلاعات ارسالی از فرم شما
    $fullname = $conn->real_escape_string($_POST['name']);
    $email    = $conn->real_escape_string($_POST['email']);
    $phone    = $conn->real_escape_string($_POST['phone']);
    $message  = $conn->real_escape_string($_POST['message']);

    // دستور درج در جدول parskhazar
    $sql = "INSERT INTO parskhazar (fullname, email, phone, message) VALUES ('$fullname', '$email', '$phone', '$message')";

    if ($conn->query($sql) === TRUE) {
        // این خروجی کلمه success به جاوااسکریپت می‌گوید که همه چیز موفقیت‌آمیز بود
        echo "success";
    } else {
        echo "error: " . $conn->error;
    }
}

$conn->close();
?>