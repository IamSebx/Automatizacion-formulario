import { ESTADOS_CIVILES, NIVELES_EDUCACION, SEXOS, TIPOS_DOCUMENTO } from '../../datos/opciones'
import { CampoEntrada } from '../CampoEntrada'
import { CampoSeleccion } from '../CampoSeleccion'
import type { PropsSeccion } from './tipos'

export function SeccionPersonal({ datos, onCambio }: PropsSeccion) {
  const esDni = datos.tipoDoc === 'DNI'
  const conSeguro = datos.formato === 'CON_SEGURO'
  const seEnviaPorCorreo = datos.cronograma === 'CORREO' || datos.envioElectronico === 'AFILIAR'

  return (
    <fieldset className="seccion">
      <legend>B. Datos personales del solicitante</legend>
      <div className="grilla">
        <CampoSeleccion
          etiqueta="Tipo de documento"
          valor={datos.tipoDoc}
          opciones={TIPOS_DOCUMENTO}
          onCambio={(valor) => onCambio('tipoDoc', valor)}
        />
        <CampoEntrada
          etiqueta="N° de documento"
          valor={datos.numDoc}
          onCambio={(valor) => onCambio('numDoc', valor)}
          requerido
          modoTeclado={esDni ? 'numeric' : 'text'}
          maxLongitud={esDni ? 8 : 12}
          patron={esDni ? '\\d{8}' : undefined}
          ayuda={esDni ? 'El DNI tiene 8 dígitos' : undefined}
        />
        <CampoEntrada
          etiqueta="Fecha de nacimiento"
          tipo="date"
          valor={datos.fechaNac}
          onCambio={(valor) => onCambio('fechaNac', valor)}
        />
        {conSeguro && (
          <>
            <CampoSeleccion
              etiqueta="Sexo"
              valor={datos.sexo}
              opciones={SEXOS}
              onCambio={(valor) => onCambio('sexo', valor)}
            />
            <CampoEntrada
              etiqueta="Nacionalidad"
              valor={datos.nacionalidad}
              onCambio={(valor) => onCambio('nacionalidad', valor)}
            />
          </>
        )}
        <CampoEntrada
          etiqueta="RUC personal"
          valor={datos.ruc}
          onCambio={(valor) => onCambio('ruc', valor)}
          modoTeclado="numeric"
          maxLongitud={11}
          patron={'\\d{11}'}
          ayuda="El RUC tiene 11 dígitos"
        />
        <CampoEntrada
          etiqueta="Apellido paterno"
          valor={datos.apPaterno}
          onCambio={(valor) => onCambio('apPaterno', valor)}
          requerido
        />
        <CampoEntrada
          etiqueta="Apellido materno"
          valor={datos.apMaterno}
          onCambio={(valor) => onCambio('apMaterno', valor)}
        />
        <CampoEntrada
          etiqueta="Primer nombre"
          valor={datos.nombre1}
          onCambio={(valor) => onCambio('nombre1', valor)}
          requerido
        />
        <CampoEntrada
          etiqueta="Segundo nombre"
          valor={datos.nombre2}
          onCambio={(valor) => onCambio('nombre2', valor)}
        />
        <CampoSeleccion
          etiqueta="Nivel de educación"
          valor={datos.educacion}
          opciones={NIVELES_EDUCACION}
          onCambio={(valor) => onCambio('educacion', valor)}
        />
        <CampoSeleccion
          etiqueta="Estado civil"
          valor={datos.estadoCivil}
          opciones={ESTADOS_CIVILES}
          onCambio={(valor) => {
            onCambio('estadoCivil', valor)
            if (valor === 'CASADO') onCambio('tieneConyuge', true)
          }}
        />
        <CampoEntrada
          etiqueta="Profesión"
          valor={datos.profesion}
          onCambio={(valor) => onCambio('profesion', valor)}
        />
        <CampoEntrada
          etiqueta="N° de dependientes"
          valor={datos.dependientes}
          onCambio={(valor) => onCambio('dependientes', valor)}
          modoTeclado="numeric"
          maxLongitud={2}
        />
        <CampoEntrada
          etiqueta="E-mail"
          tipo="email"
          valor={datos.email}
          onCambio={(valor) => onCambio('email', valor)}
          requerido={seEnviaPorCorreo}
          ayuda={seEnviaPorCorreo ? 'Obligatorio: aquí se envían el cronograma y la información' : undefined}
          columnas={2}
        />
      </div>
    </fieldset>
  )
}
