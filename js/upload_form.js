// file upload
$("form").on("change", ".file-upload-field", function () {
    $(this).parent(".Upload_file, .Upload_image").attr("data-text", $(this).val().replace(/.*(\/|\\)/, ''));
});