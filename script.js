document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('feedbackForm');
    const successMessage = document.getElementById('successMessage');
    const resetBtn = document.getElementById('resetBtn');


    const wrapper = document.querySelector('.form-wrapper');
    const container = document.querySelector('.container');

    container.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 50;


        if (window.innerWidth > 768) {
            wrapper.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        }
    });

    container.addEventListener('mouseenter', () => {
        wrapper.style.transition = 'none';
    });

    container.addEventListener('mouseleave', () => {
        wrapper.style.transition = 'transform 0.5s ease, box-shadow 0.3s ease';
        wrapper.style.transform = `rotateY(0deg) rotateX(0deg)`;
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();


        const submitBtn = form.querySelector('.submit-btn');
        const originalContent = submitBtn.innerHTML;

        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Submitting...';
        submitBtn.style.opacity = '0.7';
        submitBtn.disabled = true;


        setTimeout(() => {

            form.style.display = 'none';
            successMessage.style.display = 'block';


            submitBtn.innerHTML = originalContent;
            submitBtn.style.opacity = '1';
            submitBtn.disabled = false;

        }, 1500);
    });


    resetBtn.addEventListener('click', () => {
        form.reset();


        const radios = document.querySelectorAll('.star-rating input');
        radios.forEach(radio => radio.checked = false);

        successMessage.style.display = 'none';


        form.style.display = 'block';
        const inputs = form.querySelectorAll('.input-group');
        inputs.forEach(input => {
            input.style.animation = 'none';
            input.offsetHeight;
            input.style.animation = null;
        });
    });
});
