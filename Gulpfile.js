const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const uglify = require('gulp-uglify');

// ------ NOSSAS TAREFAS ------

function compilaSass() {
    // CAMINHO CORRETO: Procura o main.scss DENTRO da pasta 'src'
    return gulp.src('./src/main.scss') 
        .pipe(sass({ outputStyle: 'compressed' })) 
        .pipe(gulp.dest('./dist/css')); 
}

function comprimeImagens() {
    // Este caminho já estava correto
    return gulp.src('./src/images/*') 
        .pipe(imagemin()) 
        .pipe(gulp.dest('./dist/images')); 
}

function comprimeJavaScript() {
    // CAMINHO CORRETO: Procura o scripts.js DENTRO da pasta 'src'
    return gulp.src('./src/scripts.js') 
        .pipe(uglify()) 
        .pipe(gulp.dest('./dist/js')); 
}

exports.default = gulp.parallel(compilaSass, comprimeImagens, comprimeJavaScript);

exports.watch = function() {
    // CAMINHOS CORRETOS: Fica "assistindo" os arquivos dentro da 'src'
    gulp.watch('./src/main.scss', gulp.parallel(compilaSass));
    gulp.watch('./src/scripts.js', gulp.parallel(comprimeJavaScript));
    gulp.watch('./src/images/*', gulp.parallel(comprimeImagens));
}