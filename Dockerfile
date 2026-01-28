# Production stage
FROM nginx:stable-alpine

# Copiar los archivos ya compilados desde la carpeta local 'dist'
COPY dist /usr/share/nginx/html

# Exponer el puerto 80 internamente
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
