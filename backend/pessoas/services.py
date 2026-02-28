from .models import Pessoa

class PessoaService:

    @staticmethod
    def criar(dados):
        return Pessoa.objects.create(**dados)

    @staticmethod
    def listar():
        return Pessoa.objects.all()

    @staticmethod
    def obter_por_id(id):
        return Pessoa.objects.get(id=id)

    @staticmethod
    def atualizar(id, dados):
        pessoa = Pessoa.objects.get(id=id)
        for chave, valor in dados.items():
            setattr(pessoa, chave, valor)
        pessoa.save()
        return pessoa

    @staticmethod
    def excluir(id):
        pessoa = Pessoa.objects.get(id=id)
        pessoa.delete()

    @staticmethod
    def calcular_peso_ideal(sexo, altura):
        if sexo == 'M':
            return (72.7 * altura) - 58
        else:
            return (62.1 * altura) - 44.7