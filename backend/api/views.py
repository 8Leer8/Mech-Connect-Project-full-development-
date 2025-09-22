from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status


@api_view(['GET'])
def hello_view(request):
    """
    Simple API endpoint that returns a hello message.
    """
    data = {
        'message': 'Hello from Django backend!',
        'status': 'success',
        'timestamp': '2025-09-22'
    }
    return Response(data, status=status.HTTP_200_OK)