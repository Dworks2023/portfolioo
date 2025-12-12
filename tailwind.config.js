/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
      },
      backgroundImage: {
        'noise': "url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAUVBMVEWFhYWDg4N3d3dtbW17e3t1dXWBgYGHh4d5eXlzc3OLi4ubm5uVlZWPj4+NjY19fX2JiYl/f39ra2uRkZGZmZlpaWmXl5dvb29xcXGTk5NnZ2c4zIgLAAAFDUlEQVR4XpXWiZKkKgyG4QBRUdz39f6PekiC3TPdPVW5PxXrhyRACDLx/gxUWbFppSRJ0mzTiqoMxJ57vcbW3IafbHNLbcssORdNqJ6VEmy4JZ1KLhGrTlQryZW2ZP1FdJFSVX/BslrJ5zLyw+pU1W5ETlXaddRm6LMbI0UfajfhFgR3IbQJN5K7kJpwM7kLtYm36NyF3MQLpC7UJt6kDLfITbxNaWqomngja5oxBV8L/hoyC2fnvs4m+NKap8D/UaU983GjzHwX4rS1MrP7TP1A20q5OGVnzHwveEt3ij1jppaCu5HhcO0OGzPTsE9g96m4GAy3WVnO6xY6s4/C7C94arB1j8SjsLsFVyJYOePRGfzgQjyr8RjdscbnHWP8Wqz9KR5OxGJ92Q5WeEwYz1HYeVKf7FmLQ1JmGxw34zEhkTsrZ5kO0wJX2CecbDYfQXB+xc3Ym+AAyVyV4Vv1jVcXyVzVmO4x+q7nSOKqYMzjh8XsX5RjrPLEVT4Ya/JHD/QZW2c+kbiKPaYveAw82RnTOyeYePIYhZ0Db/gDPGN6D9+CMH1BmN5hsBXBzqzgPQh2xvQRXoNgZ0wfnCDYGVMnCXbG1EWCnTGRgX+q9J5wsuMPwVH5TXAkrpoFR/qUcOS4avAHQFw1OEPBCVMXJIirJmcIONnpIXgpfhEcka+Co+XX4GQinrppmeOqTZ3hp2UnTG9s13dkFGF6TbeBJ3OEb3pGV8LJjgdj5wTPU8b0xjB3Gof9xQYT1GJnTB/JYExvmDT7e/p0Nsbcm8aYk4Z7X/ExYW7ZBuFkp0n8mJAI7TERZylhesOQs4Y3PHOT+DVsxoypEQ02mnQM2Z1XjKnhaSEnzMOE4KF4woT1GQSl+Jq4YKMrCHZmB5sQbPRm/wXBRu/NTgg2erN/g0/Jn4KN3uxf4aHiU+KE3uzJGwknerN/R2Pw0hZmQm/27wimJZ5nNX19okm83z5OJP6rj1PFe/XBRpF5r17YeFK8Vy9sPCveqxc2Xijs/UqFjfdwDZiHwZPiFVr7jZdqjHfBxnvUJ/ZbeZDVm6FP7dcyfq03tF/N+L3esFsxiZAXTPR+DmT1RrGQF15J+aWnUG8w7QsgbE7/oV9l8/m0fgU2Vf+fXxkdT+tX6qc+QNcv5bN+7e9T+rW9Mf8Bn/R7+5N+cW/Kp/3m7hV82m/vXuHH/fpecS/uOXkX9/yek5eEOL0XSHq5l5B7eS8DYaU8y/1pL5xjUF64wAQnxQtXqKC+cImcyAtX2UDfr1+nByt1tMoFR6ldcNJ7F1wkdMFVI0PgBHuDwE3kGFy1awxumsa4CLEJ7pp5cBeqiTe4aRrjLVozE+9RBuZ9ajPzTvZu5r1qUcb7WcfaF/QYnGl9VV5d7ctK0OuvtxZmvoM1KrzcmHkLW3vh9Qal8n8oLhNfbXO5/Lz4cpsrVeKLba7WiS+0uWQSX2Zz0Sa+yOa0dX9nc9Imzt5sJo3j3GwWXeZszfLqMmdrpq5zpmbrPudotkIljGZrVcpothanaLZWKY1ma9S6O8ZWKvXRbIXKOsZUJBajMZb0cYylbMRYksQYS/qIsbSLMZbcqvQZY6r6jDFZfcaYmFHxGBM1Ko4/RUbF8afUqLgYjUlxKRiT4lIwJsWlYEyKS8GYFJeC/wGoT5hmQgXtFAAAAABJRU5ErkJggg==')",
      },
      perspective: {
        '1000': '1000px',
      },
    },
  },
  plugins: [],
};