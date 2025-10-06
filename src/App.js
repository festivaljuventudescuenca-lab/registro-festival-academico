import React from 'react';
import { motion } from 'framer-motion';
import InscripcionForm from './components/InscripcionForm';
import './styles.css';
import logo from './img/logo.png'; // importa la imagen
import fondo from './img/fondo.png'; // importa la imagen de fondo
const App = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col font-display group/design-root overflow-x-hidden" style={{ backgroundImage: `url(${fondo})` }}>
      <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-2">
            <img
              alt="Festival Logo"
              className="h-10 w-10 rounded-full"
              src={logo}
            />
            <h1 className="text-xl font-bold text-slate-200 ">Festival Nacional de Juventudes</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto flex h-full grow flex-col px-4 md:px-0">
        <div className="flex flex-1 justify-center py-5">
          <div className="flex flex-col max-w-4xl flex-1 px-4 md:px-0">
            <div className="flex flex-col gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col gap-3 p-4 text-center"
              >
                <p className="text-slate-200 dark:text-dark text-4xl font-black leading-tight tracking-tighter">
                  Inscripción al Congreso Académico
                </p>
                <img
                  alt="Festival Logo"
                  src={logo}
                />
              </motion.div>
              <InscripcionForm />
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 p-8 text-center md:text-left">
          <p className="text-slate-200 dark:text-slate-200 text-sm">
            © 2025 Festival Nacional de Juventudes. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <a className="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors" href="#">Facebook</a> |
            <a className="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors" href="#">Instagram</a> |
            <a className="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors" href="#">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;