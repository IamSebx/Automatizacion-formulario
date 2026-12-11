import { CONDICIONES_LABORALES, SEXOS, TIPOS_DOCUMENTO } from '../../datos/opciones'
import { CampoEntrada } from '../CampoEntrada'
import { CampoSeleccion } from '../CampoSeleccion'
import { SeccionOpcional } from '../SeccionOpcional'
import type { PropsSeccion } from './tipos'

export function SeccionConyuge({ datos, onCambio }: PropsSeccion) {
  const esDni = datos.cyTipoDoc === 'DNI'
  const conSeguro = datos.formato === 'CON_SEGURO'

  return (
    <SeccionOpcional
      titulo="E. Cónyuge"
      etiquetaCasilla="El cliente tiene cónyuge"
      activa={datos.tieneConyuge}
      onCambiarActiva={(activa) => onCambio('tieneConyuge', activa)}
    >
      <div className="grilla">
        <CampoSeleccion
          etiqueta="Tipo de documento"
          valor={datos.cyTipoDoc}
          opciones={TIPOS_DOCUMENTO}
          onCambio={(valor) => onCambio('cyTipoDoc', valor)}
        />
        <CampoEntrada
          etiqueta="N° de documento"
          valor={datos.cyNumDoc}
          onCambio={(valor) => onCambio('cyNumDoc', valor)}
          requerido
          modoTeclado={esDni ? 'numeric' : 'text'}
          maxLongitud={esDni ? 8 : 12}
          patron={esDni ? '\\d{8}' : undefined}
          ayuda={esDni ? 'El DNI tiene 8 dígitos' : undefined}
        />
        <CampoEntrada
          etiqueta="Fecha de nacimiento"
          tipo="date"
          valor={datos.cyFechaNac}
          onCambio={(valor) => onCambio('cyFechaNac', valor)}
        />
        {conSeguro && (
          <>
            <CampoSeleccion
              etiqueta="Sexo"
              valor={datos.cySexo}
              opciones={SEXOS}
              onCambio={(valor) => onCambio('cySexo', valor)}
            />
            <CampoEntrada
              etiqueta="Nacionalidad"
              valor={datos.cyNacionalidad}
              onCambio={(valor) => onCambio('cyNacionalidad', valor)}
            />
          </>
        )}
        <CampoEntrada
          etiqueta="Apellido paterno"
          valor={datos.cyApPaterno}
          onCambio={(valor) => onCambio('cyApPaterno', valor)}
          requerido
        />
        <CampoEntrada
          etiqueta="Apellido materno"
          valor={datos.cyApMaterno}
          onCambio={(valor) => onCambio('cyApMaterno', valor)}
        />
        <CampoEntrada
          etiqueta="Primer nombre"
          valor={datos.cyNombre1}
          onCambio={(valor) => onCambio('cyNombre1', valor)}
          requerido
        />
        <CampoEntrada
          etiqueta="Segundo nombre"
          valor={datos.cyNombre2}
          onCambio={(valor) => onCambio('cyNombre2', valor)}
        />
        <CampoSeleccion
          etiqueta="Condición laboral"
          valor={datos.cyLabTipo}
          opciones={CONDICIONES_LABORALES}
          onCambio={(valor) => onCambio('cyLabTipo', valor)}
        />
        <CampoEntrada
          etiqueta="Centro de trabajo"
          valor={datos.cyCentro}
          onCambio={(valor) => onCambio('cyCentro', valor)}
        />
        <CampoEntrada
          etiqueta="Giro del negocio"
          valor={datos.cyGiro}
          onCambio={(valor) => onCambio('cyGiro', valor)}
        />
        <CampoEntrada
          etiqueta="Cargo"
          valor={datos.cyCargo}
          onCambio={(valor) => onCambio('cyCargo', valor)}
        />
        <CampoEntrada
          etiqueta="Ingreso mensual neto"
          valor={datos.cyIngreso}
          onCambio={(valor) => onCambio('cyIngreso', valor)}
          modoTeclado="decimal"
        />
        <CampoEntrada
          etiqueta="Profesión"
          valor={datos.cyProfesion}
          onCambio={(valor) => onCambio('cyProfesion', valor)}
        />
        <CampoEntrada
          etiqueta="Grado"
          valor={datos.cyGrado}
          onCambio={(valor) => onCambio('cyGrado', valor)}
        />
        <CampoEntrada
          etiqueta="E-mail"
          tipo="email"
          valor={datos.cyEmail}
          onCambio={(valor) => onCambio('cyEmail', valor)}
        />
        <CampoEntrada
          etiqueta="Teléfono"
          tipo="tel"
          valor={datos.cyTelefono}
          onCambio={(valor) => onCambio('cyTelefono', valor)}
        />
      </div>
    </SeccionOpcional>
  )
}
