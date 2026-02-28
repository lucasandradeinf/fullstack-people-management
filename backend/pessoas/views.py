from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import PessoaDTO
from .services import PessoaService


@api_view(['GET', 'POST'])
def pessoas_list_create(request):

    if request.method == 'GET':
        pessoas = PessoaService.listar()
        serializer = PessoaDTO(pessoas, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        serializer = PessoaDTO(data=request.data)
        if serializer.is_valid():
            pessoa = PessoaService.criar(serializer.validated_data)
            return Response(PessoaDTO(pessoa).data)
        return Response(serializer.errors)


@api_view(['GET', 'PUT', 'DELETE'])
def pessoa_detail(request, id):

    if request.method == 'GET':
        pessoa = PessoaService.obter_por_id(id)
        return Response(PessoaDTO(pessoa).data)

    if request.method == 'PUT':
        serializer = PessoaDTO(data=request.data)
        if serializer.is_valid():
            pessoa = PessoaService.atualizar(id, serializer.validated_data)
            return Response(PessoaDTO(pessoa).data)
        return Response(serializer.errors)

    if request.method == 'DELETE':
        PessoaService.excluir(id)
        return Response({"status": "excluído"})


@api_view(['GET'])
def peso_ideal(request, id):
    pessoa = PessoaService.obter_por_id(id)
    peso = PessoaService.calcular_peso_ideal(pessoa.sexo, pessoa.altura)
    return Response({"peso_ideal": peso})