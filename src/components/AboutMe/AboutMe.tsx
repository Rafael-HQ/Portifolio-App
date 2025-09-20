import React from 'react';
import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from './AboutMeStyle';

export function AboutMe() {
  return (
    <>
      <LinearGradient
        colors={['rgba(3, 0, 3, 0.6)', 'rgba(27, 0, 27, 0.3)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.containerText}
      >
        <Text style={styles.title}>Sobre mim</Text>
        <Text style={styles.text}>
          Meu nome é Rafael, nasci em Belo Horizonte e desde criança sempre tive curiosidade em entender como as coisas funcionam, principalmente quando se tratava de tecnologia.
          Estudei na escola Francisco Cardoso Assunção, onde comecei a me descobrir e a sonhar com o futuro. Mais tarde, entrar para a PUC Minas foi uma das minhas maiores conquistas, um passo que me deixou muito feliz e orgulhoso.
          {"\n"}{"\n"}{"\n"}
          Fora dos estudos, sou alguém simples: adoro jogar, ouvir música e me perder nesses momentos que me trazem leveza. Acredito que esses detalhes dizem muito sobre mim, sou movido pela paixão em aprender, mas também sei valorizar aquilo que me faz bem no dia a dia.
        </Text>
      </LinearGradient>
      <LinearGradient
        colors={['rgba(3, 0, 3, 0.6)', 'rgba(27, 0, 27, 0.3)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.containerText}
      >
        <Text style={styles.title}>Experiencia</Text>
        <Text style={styles.subTitile}>Desenvolvedor Back-End</Text>
        <Text style={styles.text}>
          Durante minha jornada acadêmica e pessoal, tive a oportunidade de desenvolver um projeto chamado Hair Day, uma aplicação web focada em facilitar o agendamento de cortes de cabelo em barbearias. A ideia surgiu da necessidade de otimizar o tempo dos clientes e simplificar a organização dos profissionais, oferecendo uma plataforma prática e acessível.{"\n"}{"\n"}

          No back-end, utilizei C# com ASP.NET para estruturar toda a lógica da aplicação, garantindo segurança, escalabilidade e boas práticas de programação. O banco de dados foi implementado em MySQL, permitindo o gerenciamento eficiente de usuários, horários e serviços.
          Esse projeto me proporcionou aprendizados valiosos, como:{"\n"}{"\n"}

          • Organização de um fluxo de agendamentos em tempo real.{"\n"}
          • Modelagem de banco de dados relacional e integração com o back-end.{"\n"}
          • Implementação de autenticação e regras de negócio com ASP.NET.{"\n"}
          • Estruturação de APIs para comunicação entre o front-end e o back-end.{"\n"}
          • Aplicação de boas práticas de clean code e arquitetura MVC.{"\n"}{"\n"}{"\n"}

          O Hair Day foi um marco importante no meu desenvolvimento, pois consolidou minha experiência em criar soluções que unem tecnologia e necessidades reais do dia a dia.

        </Text>
      </LinearGradient>
    </>
  );
}
