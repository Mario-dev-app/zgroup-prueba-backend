import { EstadoEnum, PrioridadEnum } from "src/modules/orden/enums";

export const tecnicos = [
    {
        nombre: 'Técnico 1',
        email: 'tecnico1@test.com',
        especialidad: 'Especialidad 1'
    },
    {
        nombre: 'Técnico 2',
        email: 'tecnico2@test.com',
        especialidad: 'Especialidad 2'
    },
    {
        nombre: 'Técnico 3',
        email: 'tecnico3@test.com',
        especialidad: 'Especialidad 3'
    }
];

export const ordenes = [
    {
        titulo: 'Orden #1',
        descripcion: 'Descripción de orden #1',
        cliente: 'Cliente 1',
        estado: EstadoEnum.Completada,
        prioridad: PrioridadEnum.Baja,
        fecha_creacion: '2025-11-10'
    },
    {
        titulo: 'Orden #2',
        descripcion: 'Descripción de orden #2',
        cliente: 'Cliente 2',
        estado: EstadoEnum.EnProgreso,
        prioridad: PrioridadEnum.Alta,
        fecha_creacion: '2025-11-13'
    },
    {
        titulo: 'Orden #3',
        descripcion: 'Descripción de orden #3',
        cliente: 'Cliente 3',
        estado: EstadoEnum.Pendiente,
        prioridad: PrioridadEnum.Media,
        fecha_creacion: '2025-11-15'
    },
    {
        titulo: 'Orden #4',
        descripcion: 'Descripción de orden #4',
        cliente: 'Cliente 4',
        estado: EstadoEnum.Completada,
        prioridad: PrioridadEnum.Urgente,
        fecha_creacion: '2025-11-18'
    }
];