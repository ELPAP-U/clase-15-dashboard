import { useEffect, useState } from 'react';
const API = "http://localhost:3000/juegos/";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { FilterMatchMode } from 'primereact/api';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Tag } from 'primereact/tag';
import { Card } from 'primereact/card';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Chip } from 'primereact/chip';

const ListJuegos = () => {
    const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [visible, setVisible] = useState(false);
    const [selectedJuego, setSelectedJuego] = useState(null);
    
    const [filters, setFilters] = useState({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS }
    });

    const getDatos = async () => {
        setLoading(true);
        try {
            const response = await fetch(API);
            if (!response.ok) throw new Error('Error en la respuesta del servidor');
            const data = await response.json();
            setDatos(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const onGlobalFilterChange = (e) => {
        const value = e.target.value;
        let _filters = { ...filters };
        _filters['global'].value = value;
        setFilters(_filters);
    };

    // Header igual que antes (renderHeader completo del mensaje anterior)
    const renderHeader = () => {
        const totalJuegos = datos.length;
        const activos = datos.filter(juego => juego.idestatus === 1).length;
        return (
            <div className="gaming-header-master" style={{
                background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 30%, #16213e 70%, #0a0a0a 100%)',
                padding: '2.5rem 2rem 2rem',
                borderRadius: '24px 24px 0 0'
            }}>
                {/* Título central notable */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-4 bg-black/40 backdrop-blur-xl px-8 py-4 rounded-3xl mb-4">
                        <div className="p-4 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl shadow-2xl">
                            <i className="pi pi-gamepad text-3xl text-white" />
                        </div>
                        <div>
                            <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 uppercase tracking-tightest">
                                GAME HUB
                            </h1>
                            <p className="text-xl text-white/90 font-bold tracking-wide uppercase">Centro de Control de Videojuegos</p>
                        </div>
                    </div>
                </div>
                {/* Search bar */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-content-between px-6">
                    <div className="flex-1 max-w-md">
                        <div className="p-input-icon-left">
                            <i className="pi pi-search text-xl text-purple-300 absolute left-4 top-1/2 transform -translate-y-1/2" />
                            <InputText 
                                value={filters['global']?.value || ''} 
                                onChange={onGlobalFilterChange} 
                                placeholder="🔍 Buscar juegos..." 
                                className="w-full p-4 pl-14 text-lg border-none shadow-2xl rounded-3xl"
                                style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(20px)' }}
                            />
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <Button icon="pi pi-refresh" label="Actualizar" className="p-button-outlined p-button-purple shadow-3" onClick={getDatos} />
                        <Button icon="pi pi-plus" label="Nuevo Juego" className="p-button-raised p-button-success shadow-5" />
                    </div>
                </div>
            </div>
        );
    };

    useEffect(() => {
        getDatos();
    }, []);

    const handleViewDetails = (juego) => {
        setSelectedJuego(juego);
        setVisible(true);
    };

    const modalFooter = (
        <div className="flex gap-3 pt-4 border-t surface-border">
            <Button 
                label="Cerrar" 
                icon="pi pi-times" 
                onClick={() => setVisible(false)} 
                className="p-button-outlined p-button-secondary shadow-3 flex-1 h-14 text-lg font-bold"
                style={{ borderRadius: '16px' }}
            />
        </div>
    );

    const actionBodyTemplate = (rowData) => (
        <div className="flex gap-1">
            <Button icon="pi pi-eye" className="p-button-rounded p-button-info shadow-3 hover:shadow-5" onClick={() => handleViewDetails(rowData)} tooltip="Ver Detalles" size="small" />
            <Button icon="pi pi-pencil" className="p-button-rounded p-button-success shadow-3 hover:shadow-5" tooltip="Editar" size="small" />
            <Button icon="pi pi-trash" className="p-button-rounded p-button-danger shadow-3 hover:shadow-5" tooltip="Eliminar" size="small" />
        </div>
    );

    if (loading) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center p-5" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)' }}>
                <Card className="text-center p-5 shadow-8" style={{ maxWidth: '400px' }}>
                    <ProgressSpinner style={{ width: '60px', height: '60px' }} strokeWidth="8" fill="var(--surface-ground)" />
                    <h3 className="text-white mt-3 mb-0">Cargando Biblioteca de Juegos...</h3>
                    <p className="text-purple-300 mt-2">Conectando con servidores en tiempo real</p>
                </Card>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center p-5">
                <Card className="text-center p-5 shadow-8 border-red-500" style={{ maxWidth: '500px', background: 'rgba(30,30,46,0.95)' }}>
                    <i className="pi pi-exclamation-triangle text-5xl text-red-400 mb-3" />
                    <h3 className="text-white mb-3">Error de Conexión</h3>
                    <p className="text-gray-300 mb-4">{error}</p>
                    <Button label="Reintentar" icon="pi pi-refresh" onClick={getDatos} className="p-button-outlined p-button-warning shadow-3" />
                </Card>
            </div>
        );
    }

    return (
        <div className="min-vh-100" style={{ 
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)',
            backgroundAttachment: 'fixed'
        }}>
            <div className="surface-overlay w-full shadow-6 border-round-xl mx-4 my-6" style={{ 
                backdropFilter: 'blur(20px)', 
                background: 'rgba(30,30,46,0.92)',
                minHeight: '90vh',
                border: '1px solid rgba(255,255,255,0.08)'
            }}>
                <DataTable 
                    value={datos} 
                    showGridlines={false}
                    paginator
                    rows={12}
                    rowsPerPageOptions={[10, 15, 25, 50]}
                    filters={filters}
                    globalFilterFields={['nombre', 'descripcion', 'fechapublicacion', 'precio']}
                    header={renderHeader}
                    className="border-round-2xl shadow-8 gaming-table"
                    stripedRows
                    removableSort
                    tableStyle={{ minWidth: '60rem' }}
                >
                    <Column field="nombre" header="🎮 TÍTULO" style={{ minWidth: '18rem' }} />
                    <Column field="descripcion" header="📝 DESCRIPCIÓN" style={{ minWidth: '24rem' }} body={(rowData) => 
                        <span className="line-height-3 text-gray-200">{rowData.descripcion?.substring(0, 100)}...</span>} />
                    <Column field="fechapublicacion" header="📅 LANZAMIENTO" style={{ minWidth: '12rem' }} 
                        body={(rowData) => new Date(rowData.fechapublicacion).toLocaleDateString('es-ES')} />
                    <Column field="precio" header="💰 PRECIO" style={{ minWidth: '10rem' }} 
                        body={(rowData) => (
                            <Chip label={`$${parseFloat(rowData.precio).toFixed(2)}`} className="font-bold text-green-800 bg-green-100 border-green-300 text-lg px-3 py-2" />
                        )} />
                    <Column field="valoracion" header="⭐ VALORACIÓN" style={{ minWidth: '10rem' }} 
                        body={(rowData) => (
                            <div className="flex align-items-center gap-1">
                                {Array.from({length: Math.floor(rowData.valoracion)}, (_, i) => (
                                    <i key={i} className="pi pi-star-fill text-yellow-400" style={{ fontSize: '18px' }} />
                                ))}
                                <span className="ml-2 font-bold text-xl text-white">{rowData.valoracion}</span>
                            </div>
                        )} />
                    <Column header="🟢 ESTADO" style={{ minWidth: '10rem' }} 
                        body={(rowData) => (
                            <Tag value={rowData.idestatus === 1 ? '🟢 ACTIVO' : '🔴 INACTIVO'} severity={rowData.idestatus === 1 ? 'success' : 'danger'} className="font-bold text-lg px-4 py-2" />
                        )} />
                    <Column header="⚙️ ACCIONES" body={actionBodyTemplate} style={{ minWidth: '10rem' }} />
                </DataTable>

                {/* 🎮 DIALOGO ULTRA PROFESIONAL - BORDES REDONDOS + GRADIENTE AZULADO */}
                <Dialog 
                    visible={visible} 
                    style={{ width: '95vw', maxWidth: '1000px' }} 
                    header=" "
                    modal 
                    footer={modalFooter} 
                    onHide={() => setVisible(false)}
                    className="gaming-dialog-ultra"
                    contentStyle={{ 
                        background: 'linear-gradient(145deg, #0a0a23 0%, #1e3a8a 25%, #1e40af 50%, #1d4ed8 75%, #1e40af 100%)',
                        borderRadius: '32px !important',
                        border: '2px solid rgba(99, 102, 241, 0.4)',
                        boxShadow: '0 35px 80px -20px rgba(30, 64, 175, 0.6), 0 0 0 1px rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(25px)',
                        fontFamily: 'inherit'
                    }}
                    headerStyle={{ borderRadius: '32px 32px 0 0' }}
                >
                    {selectedJuego && (
                        <div className="p-0 overflow-hidden">
                            {/* HEADER HERO CON BORDES REDONDOS */}
                            <div className="p-8 pb-6 border-b-4 border-white/20 relative overflow-hidden" 
                                 style={{ 
                                    background: 'linear-gradient(135deg, rgba(99,102,241,0.9) 0%, rgba(79,70,229,0.9) 50%, rgba(59,130,246,0.9) 100%)',
                                    borderRadius: '32px 32px 0 0',
                                    position: 'relative'
                                 }}>
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.3),transparent),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.1),transparent)] opacity-75"></div>
                                
                                <div className="relative z-10 flex justify-content-between align-items-start flex-wrap gap-6">
                                    {/* TÍTULO GIGANTE */}
                                    <div className="flex-1 min-w-0">
                                        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-[-0.05em] mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-purple-200 drop-shadow-2xl leading-tight">
                                            {selectedJuego.nombre}
                                        </h1>
                                        <div className="flex flex-wrap gap-4 items-center">
                                            <div className="bg-white/20 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/30 shadow-xl">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-3 bg-white/30 rounded-xl border border-white/50">
                                                        <i className="pi pi-star-fill text-2xl text-yellow-300" />
                                                    </div>
                                                    <div>
                                                        <span className="text-3xl font-black text-white block">★ {selectedJuego.valoracion}</span>
                                                        <span className="text-lg text-white/80 font-bold uppercase tracking-wide">DE 5 ESTRELLAS</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <Chip 
                                                label={`$${parseFloat(selectedJuego.precio).toFixed(2)}`} 
                                                className="text-4xl font-black px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-4 border-none rounded-3xl"
                                            />
                                        </div>
                                    </div>

                                    {/* ESTADO PRINCIPAL */}
                                    <div className="flex flex-column gap-3">
                                        <div className={`p-6 rounded-3xl shadow-4 flex align-items-center justify-content-center gap-3 text-center w-20rem ${selectedJuego.idestatus === 1 ? 'bg-emerald-500/20 border-emerald-500/50' : 'bg-red-500/20 border-red-500/50'}`} style={{ border: '2px solid' }}>
                                            <div className={`w-20 h-20 border-4 border-circle flex align-items-center justify-content-center shadow-3 ${selectedJuego.idestatus === 1 ? 'bg-emerald-500' : 'bg-red-500'}`}>
                                                <i className={`pi text-3xl ${selectedJuego.idestatus === 1 ? 'pi-check-circle text-white' : 'pi-times-circle text-white'}`} />
                                            </div>
                                            <div>
                                                <span className="text-2xl font-black text-white block uppercase tracking-wider">{selectedJuego.idestatus === 1 ? '🟢 ONLINE' : '🔴 OFFLINE'}</span>
                                                <span className="text-lg font-bold text-white/80">SERVIDOR</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* BODY PRINCIPAL CON SECCIONES COLORIDAS */}
                            <div className="p-8 pt-6">
                                {/* DESCRIPCIÓN GIGANTE */}
                                <div className="mb-10">
                                    <h2 className="text-4xl font-black mb-6 flex align-items-center gap-4 uppercase tracking-wider bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent drop-shadow-xl">
                                        <i className="pi pi-info-circle text-3xl" />
                                        DESCRIPCIÓN COMPLETA
                                    </h2>
                                    <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl border-2 border-cyan-500/30 shadow-4 overflow-hidden relative">
                                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400"></div>
                                        <p className="text-2xl text-white/95 leading-relaxed m-0 line-height-4 text-justify" style={{ fontWeight: '300', letterSpacing: '0.5px' }}>
                                            {selectedJuego.descripcion}
                                        </p>
                                    </div>
                                </div>

                                {/* STATS EN GRID 3D */}
                                <div className="grid lg:grid-cols-3 gap-6 mb-10">
                                    {/* PRECIO */}
                                    <Card className="gaming-stat-card-ultra h-full transform hover:scale-105 transition-all duration-300" style={{ 
                                        background: 'linear-gradient(145deg, rgba(34,197,94,0.3) 0%, rgba(16,185,129,0.2) 100%)',
                                        border: '2px solid rgba(34,197,94,0.6)',
                                        borderRadius: '24px',
                                        boxShadow: '0 20px 40px -10px rgba(34,197,94,0.3)'
                                    }}>
                                        <div className="flex flex-column h-full">
                                            <div className="flex align-items-center gap-4 mb-6">
                                                <div className="p-4 bg-emerald-500/80 backdrop-blur-sm rounded-2xl border-2 border-white/30 shadow-3">
                                                    <i className="pi pi-dollar text-3xl text-white" />
                                                </div>
                                                <div>
                                                    <span className="text-xl uppercase font-bold text-emerald-200 block tracking-wider opacity-90">PRECIO OFICIAL</span>
                                                </div>
                                            </div>
                                            <div className="text-center">
                                                <span className="text-6xl font-black text-emerald-400 drop-shadow-2xl">${parseFloat(selectedJuego.precio).toFixed(2)}</span>
                                                <p className="text-2xl font-bold text-white/90 mt-2 uppercase tracking-wide">USD</p>
                                            </div>
                                        </div>
                                    </Card>

                                    {/* VALORACIÓN */}
                                    <Card className="gaming-stat-card-ultra h-full transform hover:scale-105 transition-all duration-300" style={{ 
                                        background: 'linear-gradient(145deg, rgba(251,191,36,0.35) 0%, rgba(234,179,8,0.25) 100%)',
                                        border: '2px solid rgba(251,191,36,0.7)',
                                        borderRadius: '24px',
                                        boxShadow: '0 20px 40px -10px rgba(251,191,36,0.4)'
                                    }}>
                                        <div className="flex flex-column h-full">
                                            <div className="flex align-items-center gap-4 mb-6">
                                                <div className="p-4 bg-yellow-500/90 backdrop-blur-sm rounded-2xl border-2 border-white/40 shadow-3">
                                                    <i className="pi pi-star-fill text-3xl text-white" />
                                                </div>
                                                <div>
                                                    <span className="text-xl uppercase font-bold text-yellow-100 block tracking-wider opacity-90">COMUNIDAD</span>
                                                </div>
                                            </div>
                                            <div className="text-center">
                                                <div className="flex justify-content-center gap-2 mb-4">
                                                    {Array.from({length: 5}, (_, i) => (
                                                        <i key={i} className={`pi pi-star${i < selectedJuego.valoracion ? '-fill' : ''} text-4xl ${i < selectedJuego.valoracion ? 'text-yellow-400 drop-shadow-2xl' : 'text-yellow-400/50'}`} />
                                                    ))}
                                                </div>
                                                <span className="text-6xl font-black text-yellow-400 drop-shadow-3xl">{selectedJuego.valoracion}</span>
                                                <p className="text-2xl font-bold text-white/90 mt-2 uppercase tracking-wide">DE 5</p>
                                            </div>
                                        </div>
                                    </Card>

                                    {/* FECHA */}
                                    <Card className="gaming-stat-card-ultra h-full transform hover:scale-105 transition-all duration-300" style={{ 
                                        background: 'linear-gradient(145deg, rgba(59,130,246,0.35) 0%, rgba(37,99,235,0.25) 100%)',
                                        border: '2px solid rgba(59,130,246,0.7)',
                                        borderRadius: '24px',
                                        boxShadow: '0 20px 40px -10px rgba(59,130,246,0.4)'
                                    }}>
                                        <div className="flex flex-column h-full">
                                            <div className="flex align-items-center gap-4 mb-6">
                                                <div className="p-4 bg-blue-500/90 backdrop-blur-sm rounded-2xl border-2 border-white/40 shadow-3">
                                                    <i className="pi pi-calendar text-3xl text-white" />
                                                </div>
                                                <div>
                                                    <span className="text-xl uppercase font-bold text-blue-100 block tracking-wider opacity-90">FECHA LANZAMIENTO</span>
                                                </div>
                                            </div>
                                            <div className="text-center">
                                                <span className="text-5xl font-black text-blue-400 drop-shadow-2xl">
                                                    {new Date(selectedJuego.fechapublicacion).toLocaleDateString('es-ES', { 
                                                        year: 'numeric', month: 'long', day: 'numeric' 
                                                    })}
                                                </span>
                                            </div>
                                        </div>
                                    </Card>
                                </div>

                                {/* ESTADO SERVIDOR FINAL */}
                                <div className="p-8 rounded-3xl surface-section border-3 border-gradient-blue relative overflow-hidden text-center" 
                                     style={{ 
                                        background: 'rgba(15,23,42,0.9)', 
                                        borderImage: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4) 1',
                                        boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)'
                                     }}>
                                    <div className="flex flex-column lg:flex-row gap-8 items-center justify-content-center">
                                        <div className="flex align-items-center gap-6">
                                            <i className="pi pi-server text-6xl text-cyan-400 drop-shadow-2xl" />
                                            <div>
                                                <h3 className="text-4xl font-black uppercase tracking-widest bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
                                                    ESTADO DEL SERVIDOR
                                                </h3>
                                                <p className="text-xl text-white/80 font-bold">Sistema de producción en tiempo real</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6 p-6 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20">
                                            <div className={`w-28 h-28 border-4 border-circle flex align-items-center justify-content-center shadow-5 text-5xl font-bold ${selectedJuego.idestatus === 1 ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' : 'bg-gradient-to-r from-red-500 to-rose-500 text-white'}`}>
                                                {selectedJuego.idestatus === 1 ? '🟢' : '🔴'}
                                            </div>
                                            <div className="text-left">
                                                <span className={`text-5xl font-black ${selectedJuego.idestatus === 1 ? 'text-emerald-400 drop-shadow-2xl' : 'text-red-400 drop-shadow-2xl'}`}>
                                                    {selectedJuego.idestatus === 1 ? 'OPERATIVO' : 'DESACTIVADO'}
                                                </span>
                                                <p className="text-2xl font-bold text-white/90 mt-2 uppercase tracking-wide">ESTADO ACTUAL</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </Dialog>
            </div>
        </div>
    );
};

export default ListJuegos;
